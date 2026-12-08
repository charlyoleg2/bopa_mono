#!/usr/bin/env node
// bopac.ts

import process from 'node:process';
import path from 'node:path';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import fs from 'node:fs';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { Hono } from 'hono';
import { validator } from 'hono/validator';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import open from 'open';
import getport from 'get-port';
import * as zz from 'zod';

import packag from '../package.json' with { type: 'json' };

const scrDir = import.meta.dirname;
const defaultPublicDir = path.join(scrDir, 'public');

// sub-routines
function sleep(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

const zPostPrint = zz.object({
	txt: zz.string()
});
const zPostMkdir = zz.object({
	dirPath: zz.string()
});
const zPostWriteFile = zz.object({
	fPath: zz.string(),
	fContent: zz.string()
});

async function mini_server(aDirectory: string, aBrowser: boolean, aPort: number) {
	//console.log(`dbg022: aDirectory: ${aDirectory}, aBrowser: ${aBrowser}, aPort: ${aPort}`);
	const chost = '127.0.0.1';

	// sanity checks for aDirectory
	if (aDirectory !== '') {
		if (!fs.existsSync(aDirectory)) {
			const eMsg = `ERR339: Error, the path ${aDirectory} doesn't exist!`;
			//console.error(eMsg);
			//process.exit(-1);
			throw eMsg;
		}
	}

	// port-number logic
	let portnumber = aPort;
	if (portnumber === 0) {
		portnumber = await getport();
	}

	// the main
	const app = new Hono();

	// end-points
	app.get('/api/bopa/backend', (ctx) => {
		return ctx.json({ backend: 'NodeJS' });
	});
	app.get('/api/bopa/work-dir-name', (ctx) => {
		const rCwd = process.cwd();
		return ctx.json({ dirname: rCwd });
	});
	app.get('/api/bopa/ls', async (ctx) => {
		const dirList = await readdir('.');
		return ctx.json({ dirList: dirList });
	});
	app.post(
		'/api/bopa/print',
		validator('json', (value, ctx) => {
			const parsed = zPostPrint.safeParse(value);
			if (!parsed.success) {
				//console.log('dbg068: zod validation fails');
				return ctx.json({ success: false }, 400);
			}
			return parsed.data;
		}),
		async (ctx) => {
			let rSuccess = false;
			try {
				const postJson = await ctx.req.valid('json');
				console.log(postJson.txt);
				rSuccess = true;
			} catch (err) {
				const errT = err as Error;
				console.error(errT.message);
				ctx.status(500);
			}
			return ctx.json({ success: rSuccess });
		}
	);
	app.post(
		'/api/bopa/mkdir',
		validator('json', (value, ctx) => {
			const parsed = zPostMkdir.safeParse(value);
			if (!parsed.success) {
				//console.log('dbg068: zod validation fails');
				return ctx.json({ success: false }, 400);
			}
			return parsed.data;
		}),
		async (ctx) => {
			let rSuccess = false;
			try {
				const postJson = await ctx.req.valid('json');
				const newDir = postJson.dirPath;
				//const newDir = new URL(postJson.dirPath, import.meta.url);
				//console.log(`mkdir ${newDir}`);
				await mkdir(newDir, { recursive: true });
				rSuccess = true;
			} catch (err) {
				const errT = err as Error;
				console.error(errT.message);
				ctx.status(500);
			}
			return ctx.json({ success: rSuccess });
		}
	);
	app.post(
		'/api/bopa/writefile',
		validator('json', (value, ctx) => {
			const parsed = zPostWriteFile.safeParse(value);
			if (!parsed.success) {
				//console.log('dbg068: zod validation fails');
				return ctx.json({ success: false }, 400);
			}
			return parsed.data;
		}),
		async (ctx) => {
			let rSuccess = false;
			try {
				const postJson = await ctx.req.valid('json');
				const fPath = postJson.fPath;
				const fContent = postJson.fContent;
				//console.log(`writeFile ${fPath}`);
				await writeFile(fPath, fContent);
				rSuccess = true;
			} catch (err) {
				const errT = err as Error;
				console.error(errT.message);
				ctx.status(500);
			}
			return ctx.json({ success: rSuccess });
		}
	);

	// static content
	if (aDirectory !== '') {
		app.use('*', serveStatic({ root: aDirectory }));
	}

	// spin the http-server
	serve(
		{
			fetch: app.fetch,
			port: portnumber
		},
		(info) => {
			console.log(
				`${packag.name} serves on port ${info.port} for host ${chost} the directory:\n ${aDirectory} ...`
			);
		}
	);
	// spin the express server
	//app.listen(portnumber, chost, () => {
	//	console.log(
	//		`${packag.name} serves on port ${portnumber} for host ${chost} the directory:\n ${aDirectory} ...`
	//	);
	//});

	// open the browser
	await sleep(1000);
	const url = `http://localhost:${portnumber}`;
	if (aBrowser) {
		console.log(`Your browser should open automatically at ${url}`);
		await open(url);
	} else {
		console.log(`Please, open the browser at ${url}`);
	}

	// final message
	console.log('Press ctrl-c to stop this http-server ...');
}

/**
 * The function that parses the cli and runs the mini-server
 */
async function feli_cli(defaultPublicDir: string, argv: string[]) {
	const args = await yargs(hideBin(argv))
		.version(packag.version)
		.usage('Usage: $0 --port <port> --directoy <directory-path>')
		.example([
			[
				'$0 -p 2022 -d MyPublic',
				'run the webserver on port 2022 and serve the content of the folder MyPublic'
			]
		])
		.option('directory', {
			alias: 'd',
			type: 'string',
			description: 'path to the directory to be served.',
			//default: `${__dirname}/webui`,
			//default: path.join(scrDir, 'public')
			default: defaultPublicDir
		})
		.option('browser', {
			alias: 'b',
			type: 'boolean',
			description: 'Open the browser at the corresponding URL.',
			default: true
		})
		.option('port', {
			alias: 'p',
			type: 'number',
			description:
				'port-number used by this web-server. If set to 0 an available port-number is automatically selected',
			default: 0
		})
		.strict()
		.parseAsync();

	await mini_server(args.directory, args.browser, args.port);
}

//console.log('bopac.ts says Hello!');
try {
	await feli_cli(defaultPublicDir, process.argv);
} catch (err) {
	console.error(`Error from feli: ${err}`);
}
//console.log('bopac.ts says Bye!');

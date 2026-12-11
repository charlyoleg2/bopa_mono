// httpClient.ts

import * as zz from 'zod';
//import { msleep } from 'bopa-lib';

const zRespBackend = zz.object({
	backend: zz.string()
});
const zRespWorkDirName = zz.object({
	dirname: zz.string()
});
const zRespLsWorkDir = zz.object({
	dirList: zz.array(zz.string())
});
const zPostResponse = zz.object({
	success: zz.boolean()
});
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

type tRespBackend = zz.infer<typeof zRespBackend>;
type tPostPrint = zz.infer<typeof zPostPrint>;
type tPostMkdir = zz.infer<typeof zPostMkdir>;
type tPostWriteFile = zz.infer<typeof zPostWriteFile>;

// @ts-expect-error : to much effort to import type of sveltekit fetch
async function getNodeBackend(sveltekitFetch): Promise<boolean> {
	let rJson: tRespBackend = { backend: 'static' };
	try {
		const resp = await sveltekitFetch('/api/bopa/backend');
		if (resp.ok) {
			const rawJson = await resp.json();
			rJson = zRespBackend.parse(rawJson);
			//} else {
			//	console.log('ERR020: fetch /api/bopa/backend failed!');
		}
	} catch (err) {
		console.log('ERR023: fetch /api/bopa/backend failed!');
		console.log(err);
	}
	const rNodeBackend = rJson.backend === 'NodeJS';
	return rNodeBackend;
}

async function getCwd(): Promise<string> {
	let rFullPath = '';
	try {
		const resp = await fetch('/api/bopa/work-dir-name');
		//await msleep(2000);
		if (resp.ok) {
			const rawJson = await resp.json();
			const parsedJson = zRespWorkDirName.parse(rawJson);
			rFullPath = parsedJson.dirname;
			//} else {
			//	console.log('ERR056: fetch /api/bopa/work-dir-name failed!');
		}
	} catch (err) {
		console.log('ERR059: fetch /api/bopa/work-dir-name failed!');
		console.log(err);
	}
	return rFullPath;
}

async function getWorkDirName(): Promise<string[]> {
	const rNames: string[] = ['', ''];
	const fullPath = await getCwd();
	if (fullPath !== '') {
		//console.log(fullPath);
		const dirList = fullPath.split('/');
		if (dirList.length > 0) {
			rNames[0] = dirList.slice(-1)[0];
		}
		if (dirList.length > 1) {
			rNames[1] = dirList.slice(-2)[0];
		}
	}
	return rNames;
}

async function getLsWorkDir(): Promise<string[]> {
	const rDirNames: string[] = [];
	try {
		const resp = await fetch('/api/bopa/ls');
		//await msleep(2000);
		if (resp.ok) {
			const rawJson = await resp.json();
			const parsedJson = zRespLsWorkDir.parse(rawJson);
			rDirNames.push(...parsedJson.dirList);
			//} else {
			//	console.log('ERR056: fetch /api/bopa/work-dir-name failed!');
		}
	} catch (err) {
		console.log('ERR096: fetch /api/bopa/ls failed!');
		console.log(err);
	}
	return rDirNames;
}

async function postPrint(iTxt: string): Promise<boolean> {
	let rSuccess = false;
	const postBody: tPostPrint = {
		txt: iTxt
	};
	try {
		const resp = await fetch('/api/bopa/print', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(postBody)
		});
		if (resp.ok) {
			const rawJson = await resp.json();
			const parsedJson = zPostResponse.parse(rawJson);
			rSuccess = parsedJson.success;
			//} else {
			//	console.log('ERR118: fetch /api/bopa/print failed!');
		}
	} catch (err) {
		console.log('ERR099: fetch /api/bopa/print failed!');
		console.log(err);
	}
	return rSuccess;
}

async function postMkdir(dirPath: string): Promise<boolean> {
	let rSuccess = false;
	const postBody: tPostMkdir = {
		dirPath: dirPath
	};
	try {
		const resp = await fetch('/api/bopa/mkdir', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(postBody)
		});
		if (resp.ok) {
			const rawJson = await resp.json();
			const parsedJson = zPostResponse.parse(rawJson);
			rSuccess = parsedJson.success;
			//} else {
			//	console.log('ERR091: fetch /api/bopa/mkdir failed!');
		}
	} catch (err) {
		console.log('ERR094: fetch /api/bopa/mkdir failed!');
		console.log(err);
	}
	return rSuccess;
}

async function postWriteFile(fPath: string, fContent: string): Promise<boolean> {
	let rSuccess = false;
	const postBody: tPostWriteFile = {
		fPath: fPath,
		fContent: fContent
	};
	try {
		const resp = await fetch('/api/bopa/writefile', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(postBody)
		});
		if (resp.ok) {
			const rawJson = await resp.json();
			const parsedJson = zPostResponse.parse(rawJson);
			rSuccess = parsedJson.success;
			//} else {
			//	console.log('ERR118: fetch /api/bopa/writefile failed!');
		}
	} catch (err) {
		console.log('ERR121: fetch /api/bopa/writefile failed!');
		console.log(err);
	}
	return rSuccess;
}

export type { tPostPrint, tPostMkdir, tPostWriteFile };
export {
	getNodeBackend,
	getCwd,
	getWorkDirName,
	getLsWorkDir,
	postPrint,
	postMkdir,
	postWriteFile,
	zPostPrint,
	zPostMkdir,
	zPostWriteFile
};

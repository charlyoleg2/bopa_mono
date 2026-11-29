// httpClient.ts

import * as zz from 'zod';
//import { msleep } from 'bopa-lib';

const zRespBackend = zz.object({
	backend: zz.string()
});
const zRespWorkDirName = zz.object({
	dirname: zz.string()
});
const zRespFs = zz.object({
	success: zz.boolean()
});
const zPostMkdir = zz.object({
	dirPath: zz.string()
});
const zPostWriteFile = zz.object({
	fPath: zz.string(),
	fContent: zz.string()
});

type tRespBackend = zz.infer<typeof zRespBackend>;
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

async function getWorkDirName(): Promise<string[]> {
	const rNames: string[] = ['', ''];
	let fullPath = '';
	try {
		const resp = await fetch('/api/bopa/work-dir-name');
		//await msleep(2000);
		if (resp.ok) {
			const rawJson = await resp.json();
			const parsedJson = zRespWorkDirName.parse(rawJson);
			fullPath = parsedJson.dirname;
			//} else {
			//	console.log('ERR056: fetch /api/bopa/work-dir-name failed!');
		}
	} catch (err) {
		console.log('ERR059: fetch /api/bopa/work-dir-name failed!');
		console.log(err);
	}
	if (fullPath !== '') {
		console.log(fullPath);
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
			const parsedJson = zRespFs.parse(rawJson);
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
			const parsedJson = zRespFs.parse(rawJson);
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

export type { tPostMkdir, tPostWriteFile };
export { getNodeBackend, getWorkDirName, postMkdir, postWriteFile, zPostMkdir, zPostWriteFile };

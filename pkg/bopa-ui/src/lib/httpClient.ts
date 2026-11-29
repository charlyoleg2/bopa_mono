// httpClient.ts

import * as zz from 'zod';
//import { msleep } from 'bopa-lib';

const zRespBackend = zz.object({
	backend: zz.string()
});
const zRespWorkDirName = zz.object({
	dirname: zz.string()
});

type tRespBackend = zz.infer<typeof zRespBackend>;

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
			//	console.log('ERR020: fetch /api/bopa/backend failed!');
		}
	} catch (err) {
		console.log('ERR023: fetch /api/bopa/work-dir-name failed!');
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

export { getNodeBackend, getWorkDirName };

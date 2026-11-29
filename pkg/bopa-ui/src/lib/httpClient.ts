// httpClient.ts

import * as zz from 'zod';

const zRespBackend = zz.object({
	backend: zz.string()
});

type tRespBackend = zz.infer<typeof zRespBackend>;

// @ts-expect-error : to much effort to import type of sveltekit fetch
async function getNodeBackend(sveltekitFetch): Promise<boolean> {
	let rJson: tRespBackend = { backend: 'static' };
	try {
		const resp = await sveltekitFetch('/backend');
		if (resp.ok) {
			const rawJson = await resp.json();
			rJson = zRespBackend.parse(rawJson);
		}
	} catch (err) {
		console.log('ERR018: fetch /backend failed!');
		console.log(err);
	}
	const rNodeBackend = rJson.backend === 'NodeJS';
	return rNodeBackend;
}

export { getNodeBackend };

import type { PageLoad } from './$types';
import { getNodeBackend } from '#lib/index.js';

export const load: PageLoad = async ({ fetch }) => {
	const bNodeBackend = await getNodeBackend(fetch);
	const rJson = { nodeBackend: bNodeBackend };
	return rJson;
};

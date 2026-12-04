// param-lib.ts

//import type { tRecipeReadRes, tKeyVal } from 'bopa-lib';
import type { tKeyVal } from 'bopa-lib';

interface tParamElem {
	name: string;
	value: string;
}

function convParamVal(paramVal: tKeyVal) {
	const rParam: tParamElem[] = [];
	for (const kk in paramVal) {
		const paramElem: tParamElem = { name: kk, value: paramVal[kk] };
		rParam.push(paramElem);
	}
	return rParam;
}

export type { tParamElem };
export { convParamVal };

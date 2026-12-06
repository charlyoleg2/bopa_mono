// libParam.ts

//import type { tRecipeReadRes, tKeyVal } from 'bopa-lib';
import type { tKeyVal } from 'bopa-lib';

interface tParamElem {
	name: string;
	value: string;
}

interface tTopDirOptions {
	createTopDir: boolean;
	checkParentDir: boolean;
	checkEmptyDir: boolean;
}

const uOpt0: tTopDirOptions = {
	createTopDir: true,
	checkParentDir: true,
	checkEmptyDir: true
};

function convParamVal(paramVal: tKeyVal) {
	const rParam: tParamElem[] = [];
	for (const kk in paramVal) {
		const paramElem: tParamElem = { name: kk, value: paramVal[kk] };
		rParam.push(paramElem);
	}
	return rParam;
}

export type { tParamElem, tTopDirOptions };
export { uOpt0, convParamVal };

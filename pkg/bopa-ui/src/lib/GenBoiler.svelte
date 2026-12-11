<script lang="ts">
	import type { tPreBoiler, tZipBoiler, tFfetch } from 'bopa-lib';
	import type { tTopDirOptions } from './libParam.ts';
	import { zipBoiler, ffetch } from 'bopa-lib';
	import {
		getCwd,
		getWorkDirName,
		getLsWorkDir,
		postPrint,
		postMkdir,
		postWriteFile
	} from './httpClient.ts';

	interface Props {
		backendNode: boolean;
		preBoil: tPreBoiler;
		uTopDir: string;
		uOpt: tTopDirOptions;
	}
	let { backendNode, preBoil, uTopDir, uOpt }: Props = $props();

	// state and derived
	let vTxt = $state('');

	// functions
	function firstFiles(): string[] {
		const rFirst: string[] = [];
		if (uOpt.createTopDir) {
			rFirst.push(uTopDir);
		} else {
			for (const item of preBoil.dirList) {
				const one = item.replaceAll(/\/.*$/g, '');
				if (!rFirst.includes(one)) {
					rFirst.push(one);
				}
			}
			for (const item of preBoil.fileList) {
				const one = item.dest.replaceAll(/\/.*$/g, '');
				if (!rFirst.includes(one)) {
					rFirst.push(one);
				}
			}
		}
		return rFirst;
	}
	async function checkFirst(): Promise<[boolean, string[], string[]]> {
		let rOk = true;
		const rBadNames: string[] = [];
		const rDirList = await getLsWorkDir();
		const firstF = firstFiles();
		for (const item of firstF) {
			if (rDirList.includes(item)) {
				rOk = false;
				rBadNames.push(item);
			}
		}
		return [rOk, rBadNames, rDirList];
	}
	async function checkConflict(): Promise<number> {
		let errCnt = 0;
		const [firstOk, firstBad, dirList] = await checkFirst();
		if (!firstOk) {
			errCnt += 1;
			vTxt += `ERR097: existing file conflicts: ${firstBad.join(', ')}\n`;
		}
		// check empty working directory
		if (uOpt.checkEmptyDir && !uOpt.createTopDir && dirList.length > 0) {
			errCnt += 1;
			vTxt += `ERR101: not empty directory: ${dirList.join(', ')}\n`;
		}
		return errCnt;
	}
	async function checkParentDir(): Promise<number> {
		let errCnt = 0;
		const dirLast = await getWorkDirName();
		if (uOpt.checkParentDir) {
			if (uOpt.createTopDir) {
				if (dirLast[0] === uTopDir) {
					errCnt += 1;
					vTxt += `ERR105: parent directory and top-directory have the same name: ${uTopDir}\n`;
				}
				if (preBoil.topDirParent !== '') {
					if (preBoil.topDirParent !== dirLast[0]) {
						errCnt += 1;
						vTxt += `ERR144: parent directory ${dirLast[0]} expected: ${preBoil.topDirParent}\n`;
					}
				}
			} else {
				if (dirLast[0] !== uTopDir) {
					errCnt += 1;
					vTxt += `ERR153: parent directory ${dirLast[0]} expected: ${uTopDir}\n`;
				}
				if (preBoil.topDirParent !== '') {
					if (preBoil.topDirParent !== dirLast[1]) {
						errCnt += 1;
						vTxt += `ERR158: parent directory ${dirLast[1]} expected: ${preBoil.topDirParent}\n`;
					}
				}
			}
		}
		return errCnt;
	}
	async function mkdirs(): Promise<number> {
		let errCnt = 0;
		for (const [idx, item] of preBoil.dirList.entries()) {
			const mkdirOk = await postMkdir(item);
			errCnt += mkdirOk ? 0 : 1;
			vTxt += `D${String(idx + 1).padStart(2)}/${preBoil.dirList.length} : ${mkdirOk ? ' ok' : 'ERR'} : ${item}\n`;
		}
		return errCnt;
	}
	async function writeFiles(): Promise<number> {
		let errCnt = 0;
		// fetch files
		const resFetch: tFfetch[] = await Promise.all(
			preBoil.fileList.map((iRF) => ffetch(preBoil.fileReplaceKV, iRF.orig))
		);
		// write files
		for (const [idx, iRF] of preBoil.fileList.entries()) {
			//const [ftxt, fsize, fcnt] = await ffetch(iPreBoiler.fileReplaceKV, iRF.orig);
			const [ftxt, fsize, fcnt] = resFetch[idx];
			const writeFileOk = await postWriteFile(iRF.dest, ftxt);
			errCnt += writeFileOk ? 0 : 1;
			const txt1 = `F${String(idx + 1).padStart(2)}/${preBoil.fileList.length}`;
			const txt2 = ` : ${writeFileOk ? ' ok' : 'ERR'}`;
			const txt3 = ` : s:${String(fsize).padStart(6)} r:${String(fcnt).padStart(3)}`;
			const txt4 = ` : ${iRF.dest}\n`;
			vTxt += txt1 + txt2 + txt3 + txt4;
		}
		return errCnt;
	}
	function download_binFile(fName: string, fContent: Blob) {
		//create temporary an invisible element
		const elem_a_download = document.createElement('a');
		//const payload = 'data:' + fMime + ';base64,' + fContent;
		const payload = URL.createObjectURL(fContent);
		elem_a_download.setAttribute('href', payload);
		elem_a_download.setAttribute('download', fName);
		//document.body.appendChild(elem_a_download); // it does not seem required to append the element to the DOM to use it
		elem_a_download.click();
		//document.body.removeChild(elem_a_download);
		elem_a_download.remove(); // Is this really required?
		URL.revokeObjectURL(payload);
	}

	// actions
	async function actionDownloadZip() {
		const fZipName = `${uTopDir}.zip`;
		// zip
		const boilerZip: tZipBoiler = await zipBoiler(preBoil, false);
		// write binary file
		//const fArrayBuffer = await boilerZip.zipBlob.arrayBuffer();
		//const fBuffer = Buffer.from(fArrayBuffer);
		//await fs.writeFile(fZipName, fBuffer);
		download_binFile(fZipName, boilerZip.zipBlob);
		// log2 in vTxt
		vTxt = `Create zip-file ${fZipName}\n`;
		vTxt += '  file-list:\n';
		for (const [idx2, iRF] of boilerZip.fileList.entries()) {
			const txt = `${idx2 + 1}/${boilerZip.fileList.length} : ${iRF.dest}
    orig: ${iRF.orig}
    size: ${iRF.size}   replaceCnt: ${iRF.replaceCnt}\n`;
			vTxt += txt;
		}
		vTxt += `Zip-file ${fZipName} created!\n`;
	}
	async function actionWriteBoiler() {
		const cwdPath = await getCwd();
		vTxt = 'Bopac writes a BoilerPlate in following Current Working Directory:\n';
		vTxt += `${cwdPath}\n`;
		let errCnt = 0;
		errCnt += await checkConflict();
		errCnt += await checkParentDir();
		if (errCnt > 0) {
			vTxt += `INFO140: Bopa encounters ${errCnt} errors and won't write boilerplate\n`;
		} else {
			const errCnt2 = await mkdirs();
			if (errCnt2 > 0) {
				vTxt += `INFO144: Bopa encounters ${errCnt} errors and stop writing boilerplate\n`;
			} else {
				errCnt += await writeFiles();
				// final
				vTxt += `Bopac finishes with ${errCnt} errors\n`;
				vTxt += `Next steps:\n`;
				vTxt += preBoil.lastMsg.join('\n');
			}
		}
		await postPrint(vTxt);
	}
</script>

<section>
	<article>
		<button class="writy" onclick={actionDownloadZip}>Download Zip</button>
		<button class={{ writy: backendNode }} disabled={!backendNode} onclick={actionWriteBoiler}>
			Write Boiler
		</button>
	</article>
	<textarea rows="15" bind:value={vTxt}></textarea>
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		padding-bottom: 20rem;
		background-color: var(--cbg);
	}
	article {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-between;
		align-items: strech;
	}
	button {
		margin: 1rem;
		border-radius: 1rem;
		border-width: 0.5rem;
		border-color: lightgrey;
		padding: 1rem;
	}
	button.writy {
		background-color: lightSkyBlue;
	}
	textarea {
		width: 100%;
		box-sizing: border-box;
	}
</style>

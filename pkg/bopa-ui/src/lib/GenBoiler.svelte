<script lang="ts">
	import type { tPreBoiler, tZipBoiler } from 'bopa-lib';
	import type { tTopDirOptions } from './libParam.ts';
	import { zipBoiler } from 'bopa-lib';
	import {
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
	function dummy(): string {
		let rTxt = '';
		rTxt += `createTopDir: ${uOpt.createTopDir}\n`;
		rTxt += `checkParentDir: ${uOpt.checkParentDir}\n`;
		rTxt += `checkEmptyDir: ${uOpt.checkEmptyDir}\n`;
		return rTxt;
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
		vTxt = 'actionWriteBoiler\n';
		const dirLast = await getWorkDirName();
		vTxt += `dirLast: ${dirLast}\n`;
		const dirList = await getLsWorkDir();
		vTxt += `dirList: ${dirList}\n`;
		const printOk = await postPrint('lala\nkoko\nnifnif');
		vTxt += `printOk: ${printOk}\n`;
		const mkdirOk = await postMkdir('aaaghbaaa');
		vTxt += `mkdirOk: ${mkdirOk}\n`;
		const writeFileOk = await postWriteFile('aaa', 'bla\nbli\nbla');
		vTxt += `writeFileOk: ${writeFileOk}\n`;
		vTxt += dummy();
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

<script lang="ts">
	import { getWorkDirName, postPrint, postMkdir, postWriteFile } from '#lib/index.ts';
	interface Props {
		backendNode: boolean;
	}
	let { backendNode }: Props = $props();

	// actions
	async function actionDownloadZip() {
		const dirLast = await getWorkDirName();
		console.log(dirLast);
		const printOk = await postPrint('lala\nkoko\nnifnif');
		console.log(printOk);
		const mkdirOk = await postMkdir('aaaghbaaa');
		console.log(mkdirOk);
		const writeFileOk = await postWriteFile('aaa', 'bla\nbli\nbla');
		console.log(writeFileOk);
	}
</script>

<section>
	<button class="writy" onclick={actionDownloadZip}>Download Zip</button>
	<button class={{ writy: backendNode }}>Write Boiler</button>
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
	button {
		margin: 1rem;
		border-radius: 1rem;
		border-color: lightgrey;
		padding: 1rem;
		background-color: lightSkyBlue;
	}
	button.writy {
		border-width: 0.5rem;
	}
</style>

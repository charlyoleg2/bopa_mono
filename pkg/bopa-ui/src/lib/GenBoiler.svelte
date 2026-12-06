<script lang="ts">
	import { getWorkDirName, postPrint, postMkdir, postWriteFile } from '#lib/index.ts';
	interface Props {
		backendNode: boolean;
	}
	let { backendNode }: Props = $props();

	// state and derived
	let vTxt = $state('');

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
		vTxt += 'hello\nho';
	}
	async function actionWriteBoiler() {
		vTxt += 'lila\nhahaha';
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

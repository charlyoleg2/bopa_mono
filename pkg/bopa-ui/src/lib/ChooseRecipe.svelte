<script lang="ts">
	import { recipeStock } from 'bopa-lib';

	const stockList = Object.keys(recipeStock);

	interface Props {
		recipeName: string;
		recipeContent: string;
	}
	let { recipeName = $bindable(), recipeContent = $bindable() }: Props = $props();
	//
	let lastUrl = $state(false);
	let lastDrop = $state(false);
	let lastFile = $state(false);
	let inUrl = $state('');
	let dropSel = $state('');
	let inFiles = $state<FileList | null>(null);

	// actions
	async function actionFetch() {
		if (/\.json$/.test(inUrl)) {
			try {
				const resp = await fetch(inUrl);
				if (resp.ok) {
					recipeContent = await resp.text();
					recipeName = inUrl.replaceAll(/^.*\//g, '');
					lastUrl = true;
					lastDrop = false;
					lastFile = false;
				}
			} catch (err) {
				console.log(err);
			}
		}
	}
	function actionDrop() {
		if (dropSel !== '') {
			recipeContent = JSON.stringify(recipeStock[dropSel]);
			recipeName = dropSel;
			lastUrl = false;
			lastDrop = true;
			lastFile = false;
		}
	}
	async function actionFile() {
		if (inFiles !== null && inFiles.length > 0) {
			const oneFile: File = inFiles[0];
			if (/\.json$/.test(oneFile.name)) {
				recipeContent = await oneFile.text();
				//console.log(oneFile.name);
				//recipeName = oneFile.name.replaceAll(/^.*\//g, '');
				recipeName = oneFile.name;
				lastUrl = false;
				lastDrop = false;
				lastFile = true;
			}
		}
	}
</script>

<section>
	<article>
		<h3>Enter a ULR to a recipe</h3>
		<input type="url" bind:value={inUrl} />
		<button class={{ last: lastUrl }} onclick={actionFetch}>Fetch</button>
	</article>
	<article>
		<h3>Select an embedded recipe</h3>
		<select bind:value={dropSel}>
			<option value="">--Please choose an recipe--</option>
			{#each stockList as item, idx (idx)}
				<option value={item}>{item}</option>
			{/each}
		</select>
		<button class={{ last: lastDrop }} onclick={actionDrop}>Select</button>
	</article>
	<article>
		<h3>Select a recipe File</h3>
		<input type="file" accept="application/json" bind:files={inFiles} />
		<button class={{ last: lastFile }} onclick={actionFile}>Load</button>
	</article>
</section>

<style>
	section {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-around;
		align-items: strech;
		gap: 2rem;
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
	section > article {
		flex-basis: 30%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		border-radius: 1rem;
		background-color: lightblue;
	}
	section > article > input[type='url'] {
		width: 80%;
	}
	section > article > button {
		display: block;
		margin: 1rem;
		border-radius: 1rem;
		border-width: 0.5rem;
		border-color: lightgrey;
		padding: 1rem;
		background-color: lightSkyBlue;
	}
	section > article > button.last {
		border-color: violet;
	}
</style>

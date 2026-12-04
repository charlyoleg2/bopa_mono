<script lang="ts">
	import type { tRecipe, tKeyVal } from 'bopa-lib';
	import { genParamVal } from 'bopa-lib';

	interface Props {
		backendNode: boolean;
		recipeJson: tRecipe;
		paramVal: tKeyVal;
	}
	let { backendNode, recipeJson, paramVal = $bindable() }: Props = $props();

	// state and derived
	let recipeParams = $derived(recipeJson.params);
	let paramInit: tKeyVal = $derived(genParamVal(recipeJson));

	// paramVal reinit after recipeJson change
	$effect(() => {
		paramVal = genParamVal(recipeJson);
	});
	function updateParamVal(pName: string, pVal: string) {
		paramVal[pName] = pVal;
	}
</script>

<section>
	<p>backendNode: {backendNode}</p>
	<ol>
		{#each recipeParams as item, idx (idx)}
			<li>
				{item.name} :
				<input
					type="text"
					size="40"
					value={paramInit[item.name]}
					onchange={(eve) => updateParamVal(item.name, eve.currentTarget.value)}
				/>
				<p>default: {paramInit[item.name]}</p>
				<p>description: {item.description}</p>
			</li>
		{/each}
	</ol>
</section>

<style>
	section {
		background-color: lightgrey;
	}
</style>

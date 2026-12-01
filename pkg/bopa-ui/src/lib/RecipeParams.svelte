<script lang="ts">
	import type { tRecipe, tKeyVal } from 'bopa-lib';
	import { genParamVal } from 'bopa-lib';

	interface Props {
		backendNode: boolean;
		recipeJson: tRecipe;
		paramVal: tKeyVal;
	}
	let { backendNode, recipeJson, paramVal = $bindable() }: Props = $props();

	// states
	//let recipeName = $state('');
	//let recipeContent = $state('');
	let paramValInit = $derived(genParamVal(recipeJson));
</script>

<section>
	<p>backendNode: {backendNode}</p>
	<p>paramVal: {Object.keys(paramVal).length}</p>
	<ol>
		{#each recipeJson.params as item, idx (idx)}
			<li>{item.name} : {paramValInit[item.name]}</li>
		{/each}
	</ol>
</section>

<style>
	section {
		background-color: lightgrey;
	}
</style>

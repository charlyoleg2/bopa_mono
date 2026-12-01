<script lang="ts">
	import type { tRecipeReadRes, tKeyVal } from 'bopa-lib';
	import { readRecipe } from 'bopa-lib';

	import ChooseRecipe from './ChooseRecipe.svelte';
	import RecipeParams from './RecipeParams.svelte';
	import GenBoiler from './GenBoiler.svelte';

	interface Props {
		backendNode: boolean;
	}
	let { backendNode }: Props = $props();

	// states
	let recipeName = $state('');
	let recipeContent = $state('');
	// derived
	let recipeRead: tRecipeReadRes = $derived(readRecipe(recipeName, recipeContent));
	let paramVal: tKeyVal = $state({});
</script>

<div>
	<h1><b>Bopa</b> quickly writes your boilerplate files</h1>
	<ChooseRecipe bind:recipeName bind:recipeContent />
	<p>Recipe: {recipeName}</p>
	<!--p>{recipeContent}</p-->
	<p>ok: {recipeRead.ok} msg: {recipeRead.msg}</p>
	<RecipeParams {backendNode} recipeJson={recipeRead.recipe} bind:paramVal />
	<p>paramVal: {Object.keys(paramVal).length}</p>
	<GenBoiler {backendNode} />
</div>

<style>
	h1 {
		font-weight: 400;
	}
	h1 > b {
		font-weight: 900;
	}
	div {
		background-color: lightgrey;
	}
</style>

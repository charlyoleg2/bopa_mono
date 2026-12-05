<script lang="ts">
	import type { tRecipeReadRes, tKeyVal } from 'bopa-lib';
	import { readRecipe } from 'bopa-lib';
	import { convParamVal } from './libParam.ts';

	import ChooseRecipe from './ChooseRecipe.svelte';
	import RecipeParams from './RecipeParams.svelte';
	import TopDir from './TopDir.svelte';
	import BoilerPrev from './BoilerPrev.svelte';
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
	let paramArray = $derived(convParamVal(paramVal));
</script>

<div>
	<h1><b>Bopa</b> quickly writes your boilerplate files</h1>
	<h2>1- Choose a recipe</h2>
	<ChooseRecipe bind:recipeName bind:recipeContent --cbg="#FE5A1D" />
	<p>Recipe: {recipeName}</p>
	<!--p>{recipeContent}</p-->
	<p>ok: {recipeRead.ok} msg: {recipeRead.msg}</p>
	<h2>2- Choose the parameter values</h2>
	<RecipeParams recipeJson={recipeRead.recipe} bind:paramVal --cbg="#FE8116" />
	<h2>3- Choose the top-directory name</h2>
	<TopDir {backendNode} --cbg="#FFA80F" />
	<h2>4- Inspect the boilerplate-preview</h2>
	<BoilerPrev {backendNode} --cbg="#FFCF07" />
	<h2>5- Generate and write the boilerplate</h2>
	<GenBoiler {backendNode} --cbg="#FFF600" />
	<!-- to be moved -->
	<p>paramVal: {Object.keys(paramVal).length}</p>
	<ol>
		{#each paramArray as item, idx (idx)}
			<li>{item.name} : {item.value}</li>
		{/each}
	</ol>
</div>

<style>
	h1 {
		font-weight: 400;
	}
	h1 > b {
		font-weight: 900;
	}
	div {
		background-color: '#fdf5e6';
	}
</style>

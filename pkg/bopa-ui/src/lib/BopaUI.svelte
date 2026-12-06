<script lang="ts">
	import type { tRecipeReadRes, tKeyVal } from 'bopa-lib';
	import type { tTopDirOptions } from './libParam.ts';
	import { readRecipe } from 'bopa-lib';
	import { convParamVal, uOpt0 } from './libParam.ts';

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
	let uTopDir: string = $state('');
	let uOpt: tTopDirOptions = $state(uOpt0);
	let paramArray = $derived(convParamVal(paramVal));
</script>

<div>
	<h1><b>Bopa</b> quickly writes your boilerplate files</h1>
	<h2>1- Choose a recipe</h2>
	<ChooseRecipe bind:recipeName bind:recipeContent --cbg="#FE5A1D" />
	<!--p>{recipeContent}</p-->
	<!--p>{recipeName}</p-->
	<!--p>ok: {recipeRead.ok} msg: {recipeRead.msg}</p-->
	{#if !recipeRead.ok}
		{#if recipeName !== ''}
			<p>Recipe: {recipeName}</p>
			<p>{recipeRead.msg}</p>
		{/if}
	{:else}
		<p>Recipe: {recipeName}</p>
		<h2>2- Choose the parameter values</h2>
		<RecipeParams recipeJson={recipeRead.recipe} bind:paramVal --cbg="#FE8116" />
		<h2>3- Choose the top-directory name</h2>
		<TopDir
			{backendNode}
			recipeJson={recipeRead.recipe}
			{paramVal}
			bind:uTopDir
			bind:uOpt
			--cbg="#FFA80F"
		/>
		<h2>4- Inspect the boilerplate-preview</h2>
		<BoilerPrev recipeJson={recipeRead.recipe} {paramVal} {uTopDir} --cbg="#FFCF07" />
		<h2>5- Generate and write the boilerplate</h2>
		<GenBoiler {backendNode} --cbg="#FFF600" />
	{/if}
	<!-- to be moved -->
	<p>paramVal: {Object.keys(paramVal).length}</p>
	<ol>
		{#each paramArray as item, idx (idx)}
			<li>{item.name} : {item.value}</li>
		{/each}
	</ol>
	<p>createTopDir: {uOpt.createTopDir} | {recipeRead.recipe.topDir.createTopDir}</p>
	<p>checkParentDir: {uOpt.checkParentDir} | {recipeRead.recipe.topDir.checkParentDir}</p>
	<p>checkEmptyDir: {uOpt.checkEmptyDir} | {recipeRead.recipe.topDir.checkEmptyDir}</p>
</div>

<style>
	h1 {
		font-weight: 400;
	}
	h1 > b {
		font-weight: 900;
	}
	div {
		padding: 1rem;
		background-color: #f9e4c0;
	}
</style>

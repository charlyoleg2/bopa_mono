<script lang="ts">
	import type { tRecipeReadRes, tKeyVal, tPreBoiler } from 'bopa-lib';
	import type { tTopDirOptions } from './libParam.ts';
	import { readRecipe, preBoiler } from 'bopa-lib';
	import { uOpt0 } from './libParam.ts';
	import pkgBopa from '../../../../package.json' with { type: 'json' };
	import pkgBopaCli from '../../../bopac/package.json' with { type: 'json' };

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
	let uTopDir2 = $derived(uOpt.createTopDir ? uTopDir : '');
	let preBoil: tPreBoiler = $derived(preBoiler(recipeRead.recipe, paramVal, uTopDir2));
</script>

<div>
	<h1><b>Bopa</b> quickly writes your boilerplate files</h1>
	<p>
		<i>Bopa online</i> can generate zip-files. <i>Bopa CLI</i> can also write files in the
		working directory with <code>npx bopac@latest</code>
		<br />
		<a href="https://charlyoleg2.github.io/bopa_mono/">Bopa V{pkgBopa.version}</a> -
		<a href="https://github.com/charlyoleg2/bopa_mono">sources</a> -
		<a href="https://www.npmjs.com/package/bopac">bopac V{pkgBopaCli.version}</a>
	</p>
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
		<p><i>Recipe</i>: {recipeName}</p>
		<p><i>Description</i>: {recipeRead.recipe.presentation.description}</p>
		<p><i>Links</i>:</p>
		<ol>
			{#each recipeRead.recipe.presentation.links as iLink, idx (idx)}
				<li><a href={iLink.url} rel="external">{iLink.label}</a></li>
			{/each}
		</ol>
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
		<BoilerPrev {preBoil} {uTopDir} --cbg="#FFCF07" />
		<h2>5- Generate and write the boilerplate</h2>
		<GenBoiler {backendNode} {preBoil} {uTopDir} {uOpt} --cbg="#FFF600" />
	{/if}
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

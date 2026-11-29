<script lang="ts">
	import ChooseRecipe from './ChooseRecipe.svelte';
	import GenBoiler from './GenBoiler.svelte';

	interface Props {
		backendNode: boolean;
	}
	let { backendNode }: Props = $props();

	// states
	let recipeName = $state('');
	let recipeContent = $state('');
</script>

<div>
	<h1><b>Bopa</b> quickly writes your boilerplate files</h1>
	<ChooseRecipe bind:recipeName bind:recipeContent />
	<p>Recipe: {recipeName}</p>
	<p>{recipeContent}</p>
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

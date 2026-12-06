<script lang="ts">
	import type { tRecipe, tKeyVal } from 'bopa-lib';
	import { genTopDirName } from 'bopa-lib';

	interface Props {
		backendNode: boolean;
		recipeJson: tRecipe;
		paramVal: tKeyVal;
		uTopDir: string;
	}
	let { backendNode, recipeJson, paramVal, uTopDir = $bindable() }: Props = $props();

	let [topDirRe, topDirCnt] = $derived(genTopDirName(recipeJson, paramVal));
	let chgRecommended = $derived(uTopDir !== topDirRe);

	// uTopDir reinit after recipeJson change
	$effect(() => {
		uTopDir = topDirRe;
	});
	function updateTopDir(pVal: string) {
		uTopDir = pVal;
	}
</script>

<section>
	Top directory
	<input
		type="text"
		size="50"
		value={topDirRe}
		onchange={(eve) => updateTopDir(eve.currentTarget.value)}
	/>
	| <span class={{ recommended: chgRecommended }}>{topDirRe}</span>
	[ {topDirCnt} ] Lala {backendNode}
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
	section > span.recommended {
		background-color: lightPink;
	}
</style>

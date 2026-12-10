<script lang="ts">
	import type { tRecipe, tKeyVal } from 'bopa-lib';
	import type { tTopDirOptions } from './libParam.ts';
	import { genTopDirName } from 'bopa-lib';

	interface Props {
		backendNode: boolean;
		recipeJson: tRecipe;
		paramVal: tKeyVal;
		uTopDir: string;
		uOpt: tTopDirOptions;
	}
	let {
		backendNode,
		recipeJson,
		paramVal,
		uTopDir = $bindable(),
		uOpt = $bindable()
	}: Props = $props();

	let [topDirRe, topDirCnt] = $derived(genTopDirName(recipeJson, paramVal));
	let chgRecommended = $derived(uTopDir !== topDirRe);
	let tdOptRe: tTopDirOptions = $derived({
		createTopDir: recipeJson.topDir.createTopDir,
		checkParentDir: recipeJson.topDir.checkParentDir,
		checkEmptyDir: recipeJson.topDir.checkEmptyDir
	});
	let bgWarn = $state(false);

	// uTopDir reinit after recipeJson change
	$effect(() => {
		uTopDir = topDirRe;
	});
	function updateTopDir(pVal: string) {
		let tVal = topDirRe;
		let tBg = true;
		if (pVal !== '' && /^[a-zA-Z0-9_-]+$/.test(pVal)) {
			tVal = pVal;
			tBg = false;
		}
		uTopDir = tVal;
		bgWarn = tBg;
	}
	// uOpt reinit after recipeJson change
	$effect(() => {
		uOpt = tdOptRe;
	});
</script>

<section>
	Top directory
	<input
		type="text"
		value={topDirRe}
		onchange={(eve) => updateTopDir(eve.currentTarget.value)}
		class={{ bgWarn: bgWarn }}
	/>
	| <span class={{ recommended: chgRecommended }}>{topDirRe}</span>
	[ {topDirCnt} ]
	<p>
		{#if recipeJson.topDir.parent === ''}
			No recommended Top-Dir-Parent
		{:else}
			Recomended Top-Dir-Parent: {recipeJson.topDir.parent}
		{/if}
	</p>
	<ol>
		<li>
			<label>
				<input type="checkbox" bind:checked={uOpt.createTopDir} />
				Create the top-directory of the boilerplate
			</label>
			<span class={{ changed: uOpt.createTopDir !== tdOptRe.createTopDir }}>
				[ {tdOptRe.createTopDir} ]
			</span>
		</li>
		<li>
			<label>
				<input type="checkbox" bind:checked={uOpt.checkParentDir} disabled={!backendNode} />
				Check the name of the parent directory
			</label>
			(if the top-directory shall be created)
			<span class={{ changed: uOpt.checkParentDir !== tdOptRe.checkParentDir }}>
				[ {tdOptRe.checkParentDir} ]
			</span>
		</li>
		<li>
			<label>
				<input type="checkbox" bind:checked={uOpt.checkEmptyDir} disabled={!backendNode} />
				Check if the working directory is empty
			</label>
			(if the top-directory shall not be created)
			<span class={{ changed: uOpt.checkEmptyDir !== tdOptRe.checkEmptyDir }}>
				[ {tdOptRe.checkEmptyDir} ]
			</span>
		</li>
	</ol>
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
	section > input[type='text'] {
		width: 40%;
	}
	section > input[type='text'].bgWarn {
		background-color: lightPink;
	}
	section > ol > li > span.changed,
	section > span.recommended {
		background-color: lightPink;
	}
</style>

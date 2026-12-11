<script lang="ts">
	import type { tRecipe, tKeyVal } from 'bopa-lib';
	import { genParamVal } from 'bopa-lib';

	interface Props {
		recipeJson: tRecipe;
		paramVal: tKeyVal;
	}
	let { recipeJson, paramVal = $bindable() }: Props = $props();

	// functions
	type tKeyBg = Record<string, boolean>;
	function genParamBg(iRecipe: tRecipe): tKeyBg {
		const rParamBg: tKeyBg = {};
		for (const iParam of iRecipe.params) {
			const pKey = iParam.name;
			rParamBg[pKey] = false;
		}
		return rParamBg;
	}
	function genParamBg2(iBg: tKeyBg, iName: string, iVal: boolean): tKeyBg {
		const rParamBg: tKeyBg = {};
		for (const iParam of Object.keys(iBg)) {
			if (iParam === iName) {
				rParamBg[iParam] = iVal;
			} else {
				rParamBg[iParam] = iBg[iParam];
			}
		}
		return rParamBg;
	}

	// state and derived
	let paramDetails = $state(false);
	let recipeParams = $derived(recipeJson.params);
	let paramInit = $derived(genParamVal(recipeJson));
	let paramBg = $derived(genParamBg(recipeJson));

	// paramVal reinit after recipeJson change
	$effect(() => {
		paramVal = paramInit;
	});
	function updateParamVal(pName: string, pVal: string) {
		let tParam = paramInit[pName];
		if (pVal !== '' && /^[a-zA-Z0-9_-]+$/.test(pVal)) {
			tParam = pVal;
			paramBg = genParamBg2(paramBg, pName, false);
		} else {
			paramBg = genParamBg2(paramBg, pName, true);
		}
		paramVal[pName] = tParam;
	}
</script>

<section>
	<label><input type="checkbox" bind:checked={paramDetails} />Show the parameter details</label>
	<ol>
		{#each recipeParams as item, idx (idx)}
			<li>
				<table>
					<tbody>
						<tr>
							<th>{item.name}</th>
							<td colspan="2">
								<input
									type="text"
									value={paramInit[item.name]}
									onchange={(eve) =>
										updateParamVal(item.name, eve.currentTarget.value)}
									class={{ bgWarn: paramBg[item.name] }}
								/>
							</td>
							<td class={{ changed: paramVal[item.name] !== item.default }}>
								{item.default}
							</td>
						</tr>
						<tr>
							<td colspan="4">
								{item.description}
							</td>
						</tr>
						<tr>
							<td>
								{#if paramDetails}
									{item.renameFilePath}
								{/if}
							</td>
							<td>
								{#if paramDetails}
									{item.renameFContent}
								{/if}
							</td>
							<td>
								{#if paramDetails}
									{item.renameLastMsgs}
								{/if}
							</td>
							<td>
								{#if paramDetails}
									{item.renameLeTopDir}
								{/if}
							</td>
						</tr>
					</tbody>
				</table>
			</li>
		{/each}
	</ol>
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
	section > ol {
		padding: 0;
	}
	section > ol > li {
		margin: 1rem;
	}
	table {
		width: 80%;
		/* border: 1px solid; */
		background-color: lightBlue;
	}
	table > tbody > tr > th,
	table > tbody > tr > td {
		min-width: 20%;
	}
	table > tbody > tr > td > input[type='text'] {
		width: 90%;
	}
	table > tbody > tr > td > input[type='text'].bgWarn {
		background-color: lightPink;
	}
	table > tbody > tr > td.changed {
		background-color: lightGreen;
	}
</style>

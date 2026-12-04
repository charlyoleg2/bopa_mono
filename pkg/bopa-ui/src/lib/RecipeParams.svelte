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
	let paramDetails = $state(false);
	let recipeParams = $derived(recipeJson.params);

	// paramVal reinit after recipeJson change
	$effect(() => {
		paramVal = genParamVal(recipeJson);
	});
	function updateParamVal(pName: string, pVal: string) {
		paramVal[pName] = pVal;
	}
</script>

<section>
	<h2>2- Choose the parameter values</h2>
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
									size="50"
									value={paramVal[item.name]}
									onchange={(eve) =>
										updateParamVal(item.name, eve.currentTarget.value)}
								/>
							</td>
							<td>{item.default}</td>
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
	<h2>3- Choose the top-directory name</h2>
	<p>backendNode: {backendNode}</p>
</section>

<style>
	section {
		background-color: lightgrey;
	}
	section > ol {
		padding: 0;
	}
	section > ol > li {
		margin: 1rem;
	}
	table {
		border: 1px solid;
	}
	table > tbody > tr > th,
	table > tbody > tr > td {
		min-width: 16rem;
	}
</style>

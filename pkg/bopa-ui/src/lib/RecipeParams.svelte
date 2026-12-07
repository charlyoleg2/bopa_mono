<script lang="ts">
	import type { tRecipe, tKeyVal } from 'bopa-lib';
	import { genParamVal } from 'bopa-lib';

	interface Props {
		recipeJson: tRecipe;
		paramVal: tKeyVal;
	}
	let { recipeJson, paramVal = $bindable() }: Props = $props();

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
									value={paramVal[item.name]}
									onchange={(eve) =>
										updateParamVal(item.name, eve.currentTarget.value)}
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
	table > tbody > tr > td.changed {
		background-color: lightGreen;
	}
</style>

<script lang="ts">
	import type { tRecipe, tKeyVal, tPreBoiler, tRemoteFile } from 'bopa-lib';
	import { preBoiler } from 'bopa-lib';

	/*
	interface tPreBoiler {
		topDir: string;
		topDirCnt: number;
		dirTree: string;
		dirList: string[];
		pathCnt: number;
		fileList: tRemoteFile[];
		fileReplaceKV: tKeyVal;
		lastMsg: string[];
		lastMsgCnt: number;
	}
	*/

	interface Props {
		recipeJson: tRecipe;
		paramVal: tKeyVal;
		preBoil: tPreBoiler;
		uTopDir: string;
		createTopDir: boolean;
	}
	let { recipeJson, paramVal, preBoil = $bindable(), uTopDir, createTopDir }: Props = $props();

	function strFileList(fileList: tRemoteFile[]): string {
		let rStr = '';
		for (const [idx, iRF] of fileList.entries()) {
			rStr += `${String(idx + 1).padStart(2)} - ${iRF.dest}\n`;
		}
		return rStr;
	}

	// state and derived
	let uTopDir2 = $derived(createTopDir ? uTopDir : '');
	let boilerPre: tPreBoiler = $derived(preBoiler(recipeJson, paramVal, uTopDir2));
	let fileListStr = $derived(strFileList(boilerPre.fileList));
	let chgRecommended = $derived(uTopDir !== boilerPre.topDir);
	$effect(() => {
		preBoil = boilerPre;
	});
</script>

<section>
	<article>
		Top directory <span class="user">{uTopDir}</span>
		| <span class={{ recommended: chgRecommended }}>{boilerPre.topDir}</span>
		[ {boilerPre.topDirCnt} ]
	</article>
	<article>
		Directory tree [ {boilerPre.pathCnt} ]
		<pre>{boilerPre.dirTree}</pre>
	</article>
	<article>
		File list
		<pre>{fileListStr}</pre>
	</article>
	<article>
		Last messages [ {boilerPre.lastMsgCnt} ]
		<pre>{boilerPre.lastMsg.join('\n')}</pre>
	</article>
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
	section > article {
		margin-top: 2rem;
		margin-bottom: 2rem;
	}
	section > article > span.user {
		padding-left: 1rem;
		padding-right: 1rem;
		background-color: aliceBlue;
	}
	section > article > span.recommended {
		background-color: lightPink;
	}
	section > article > pre {
		padding: 1rem;
		background-color: aliceBlue;
	}
</style>

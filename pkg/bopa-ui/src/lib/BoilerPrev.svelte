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
		uTopDir: string;
	}
	let { recipeJson, paramVal, uTopDir }: Props = $props();

	function strFileList(fileList: tRemoteFile[]): string {
		let rStr = '';
		for (const [idx, iRF] of fileList.entries()) {
			rStr += `${String(idx + 1).padStart(1)} - ${iRF.dest}\n`;
		}
		return rStr;
	}

	// state and derived
	let boilerPre: tPreBoiler = $derived(preBoiler(recipeJson, paramVal));
	let fileListStr = $derived(strFileList(boilerPre.fileList));
</script>

<section>
	<article>
		Top directory <span class="user">{uTopDir}</span>
		| <span class="recommended">{boilerPre.topDir}</span>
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
		background-color: aliceBlue;
	}
	section > article > span.recommended {
		background-color: lightSkyBlue;
	}
	section > article > pre {
		padding: 1rem;
		background-color: aliceBlue;
	}
</style>

<script lang="ts">
	import type { tPreBoiler, tRemoteFile } from 'bopa-lib';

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
		preBoil: tPreBoiler;
		uTopDir: string;
	}
	let { preBoil, uTopDir }: Props = $props();

	function strFileList(fileList: tRemoteFile[]): string {
		let rStr = '';
		for (const [idx, iRF] of fileList.entries()) {
			rStr += `${String(idx + 1).padStart(2)} - ${iRF.dest}\n`;
		}
		return rStr;
	}

	// state and derived
	let fileListStr = $derived(strFileList(preBoil.fileList));
	let chgRecommended = $derived(uTopDir !== preBoil.topDir);
</script>

<section>
	<article>
		Top directory <span class="user">{uTopDir}</span>
		| <span class={{ recommended: chgRecommended }}>{preBoil.topDir}</span>
		[ {preBoil.topDirCnt} ]
	</article>
	<article>
		Directory tree [ {preBoil.pathCnt} ]
		<pre>{preBoil.dirTree}</pre>
	</article>
	<article>
		File list
		<pre>{fileListStr}</pre>
	</article>
	<article>
		Last messages [ {preBoil.lastMsgCnt} ]
		<pre>{preBoil.lastMsg.join('\n')}</pre>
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

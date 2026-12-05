<script lang="ts">
	interface Props {
		backendNode: boolean;
	}
	let { backendNode }: Props = $props();
</script>

<section>
	Lili {backendNode}
</section>

<style>
	section {
		margin: 0;
		border-radius: 1rem;
		padding: 1rem;
		background-color: var(--cbg);
	}
</style>

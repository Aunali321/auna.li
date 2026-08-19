<script lang="ts">
	interface Props {
		cols?: number;
		children?: import('svelte').Snippet;
	}

	let { cols = 2, children }: Props = $props();
</script>

<div class="grid gap-4 my-6" style="grid-template-columns: repeat({cols}, minmax(0, 1fr));">
	{@render children?.()}
</div>

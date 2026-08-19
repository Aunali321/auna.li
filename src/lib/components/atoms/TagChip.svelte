<script lang="ts">
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

<div
	class="flex items-center rounded-full dark:bg-indigo-400/10 bg-indigo-300/25
		px-3 py-1 text-xs font-medium leading-5 text-latte-lavender dark:text-mocha-lavender"
>
	{@render children?.()}
</div>

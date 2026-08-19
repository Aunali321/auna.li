<script lang="ts">
	interface Props {
		title?: string;
		children?: import('svelte').Snippet;
	}

	let { title = 'TL;DR', children }: Props = $props();
</script>

<div
	class="tldr my-6 rounded-lg border border-latte-lavender/30 dark:border-mocha-lavender/30 bg-latte-lavender/5 dark:bg-mocha-lavender/5 overflow-hidden"
>
	<div
		class="flex items-center gap-2 px-4 py-2 bg-latte-lavender/10 dark:bg-mocha-lavender/10 border-b border-latte-lavender/20 dark:border-mocha-lavender/20"
	>
		<span class="text-lg">⚡</span>
		<span class="font-semibold text-latte-lavender dark:text-mocha-lavender">{title}</span>
	</div>
	<div class="px-4 py-3 text-gray-700 dark:text-gray-300 prose-p:my-1 prose-ul:my-1 prose-li:my-0">
		{@render children?.()}
	</div>
</div>

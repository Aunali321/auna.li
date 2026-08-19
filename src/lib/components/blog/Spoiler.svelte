<script lang="ts">
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
	let revealed = $state(false);
</script>

<span
	class="inline cursor-pointer transition-all duration-200 rounded px-1
		{revealed
		? 'bg-transparent text-inherit'
		: 'bg-gray-900 dark:bg-gray-100 text-transparent hover:bg-gray-700 dark:hover:bg-gray-300 select-none'}"
	onclick={() => (revealed = true)}
	onkeypress={(e) => e.key === 'Enter' && (revealed = true)}
	role="button"
	tabindex="0"
	title={revealed ? '' : 'Click to reveal'}>{@render children?.()}</span
>

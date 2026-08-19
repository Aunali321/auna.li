<script lang="ts">
	import RouterEvents from '../../../data/RouterEvents';
	interface Props {
		href?: string;
		children?: import('svelte').Snippet;
	}

	let { href = '', children }: Props = $props();
</script>

<a {href}>
	<!-- Check if href is equal to the first path -->
	<li class:selected={href === '/' + $RouterEvents.target_url.pathname.split('/')[1]}>
		<span>{@render children?.()}</span>
	</li>
</a>

<style>
	li.selected {
		@apply text-latte-blue dark:text-ctp-mauve underline underline-offset-8 decoration-2 font-semibold;
	}
</style>

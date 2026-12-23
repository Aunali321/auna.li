<script lang="ts">
	import { navigating, page } from '$app/state';
	interface Props {
		href?: string;
		children?: import('svelte').Snippet;
	}

	let { href = '', children }: Props = $props();
	const targetUrl = $derived(navigating.to?.url ?? page.url);
</script>

<a {href}>
	<!-- Check if href is equal to the first path -->
	<li class:selected={href === '/' + targetUrl.pathname.split('/')[1]}>
		<span>{@render children?.()}</span>
	</li>
</a>

<style>
	li.selected {
		@apply text-latte-blue dark:text-ctp-mauve underline underline-offset-8 decoration-2 font-semibold;
	}
</style>

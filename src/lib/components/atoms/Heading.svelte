<script lang="ts">
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

<h2
	class="text-xl mt-10 md:mt-0 text-center md:text-left mb-5 font-bold uppercase tracking-widest text-latte-blue lg:relative lg:right-4 dark:text-ctp-mauve"
>
	{@render children?.()}
</h2>

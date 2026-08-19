<script lang="ts">
	import TagChip from './TagChip.svelte';
	import AnimatedLink from './AnimatedLink.svelte';

	interface Props {
		project: {
			role: string;
			timespan: string;
			href: string;
			short_description: string;
			images?: string[];
			external_links: { url: string; label: string }[];
			tags: string[];
			description: string;
		};
	}

	let { project }: Props = $props();
	const featured = $derived(Boolean(project.images?.length));
	let activeImage = $state(0);
</script>

<article
	class="h-full flex flex-col {featured
		? 'md:col-span-2 md:flex-row'
		: ''} bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md overflow-hidden hover:shadow-lg hover:border-latte-lavender/50 dark:hover:border-mocha-lavender/40 transition-all duration-200"
>
	{#if project.images?.length}
		<div
			class="md:w-1/2 shrink-0 flex flex-col border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700"
		>
			<a href={project.href} class="flex-1 min-h-0">
				<img
					src={project.images[activeImage]}
					alt="{project.role} screenshot {activeImage + 1}"
					loading="lazy"
					class="w-full h-full object-cover object-left-top"
				/>
			</a>
			{#if project.images.length > 1}
				<div
					class="flex gap-2 p-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60"
				>
					{#each project.images as image, i}
						<button
							type="button"
							aria-label="Show {project.role} screenshot {i + 1}"
							aria-pressed={activeImage === i}
							onclick={() => (activeImage = i)}
							class="w-16 aspect-video overflow-hidden rounded border transition-colors {activeImage ===
							i
								? 'border-latte-blue dark:border-ctp-mauve'
								: 'border-gray-200 dark:border-gray-600 opacity-60 hover:opacity-100'}"
						>
							<img src={image} alt="" loading="lazy" class="w-full h-full object-cover object-left-top" />
						</button>
					{/each}
				</div>
			{/if}
		</div>
	{/if}
	<div class="p-5 flex flex-col flex-1">
		<div class="flex items-baseline justify-between gap-3 flex-wrap">
			<a
				href={project.href}
				class="group text-lg font-semibold text-slate-900 dark:text-slate-100 hover:text-latte-lavender dark:hover:text-mocha-lavender transition-colors"
			>
				{project.role}<svg
					class="inline-block ml-1.5 h-3.5 w-3.5 -translate-y-px transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					viewBox="0 0 24 24"
					aria-hidden="true"
					><path
						d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
						stroke-linecap="round"
						stroke-linejoin="round"
					/></svg
				>
			</a>
			<span class="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400"
				>{project.timespan}</span
			>
		</div>
		<p class="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
			{project.short_description}
		</p>
		<p class="mt-3 text-sm leading-normal text-slate-700 dark:text-slate-300">
			{@html project.description}
		</p>
		<div class="mt-auto pt-3 flex flex-wrap items-center gap-x-4">
			{#each project.external_links as link}
				<AnimatedLink href={link.url} showIcon>{link.label}</AnimatedLink>
			{/each}
		</div>
		{#if project.tags.length > 0}
			<ul class="mt-1 flex flex-wrap">
				{#each project.tags as tag}
					<li class="mr-1.5 mt-2"><TagChip>{tag}</TagChip></li>
				{/each}
			</ul>
		{/if}
	</div>
</article>

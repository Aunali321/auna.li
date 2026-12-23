<script lang="ts">
	import { slide } from 'svelte/transition';
	import TagChip from './TagChip.svelte';
	import AnimatedLink from './AnimatedLink.svelte';

	interface Props {
		work: {
			name: string;
			href?: string;
			logo?: string;
			summary: string;
			roles: { role: string; timespan: string; description: string; tags: string[] }[];
		};
	}

	let { work }: Props = $props();
	let expanded = $state(false);
	const expandable = $derived(work.roles.length > 0);
	const panelId = $derived(`work-${work.name.toLowerCase().replace(/[^a-z]+/g, '-')}`);
</script>

{#snippet logo()}
	{#if work.logo}
		<img
			src={work.logo}
			alt="{work.name} logo"
			class="h-12 w-12 shrink-0 rounded-full dark:bg-gray-200"
		/>
	{:else}
		<span
			class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-latte-blue dark:text-ctp-mauve"
			aria-hidden="true"
		>
			<svg
				class="h-6 w-6"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				viewBox="0 0 24 24"
			>
				<rect x="3" y="7.5" width="18" height="12" rx="2" />
				<path d="M8.5 7.5v-2a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2M3 12.5h18" />
			</svg>
		</span>
	{/if}
{/snippet}

<div
	class="flex flex-col bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg hover:border-latte-lavender/50 dark:hover:border-mocha-lavender/40 transition-all duration-200"
>
	{#if expandable}
		<button
			type="button"
			aria-expanded={expanded}
			aria-controls={panelId}
			onclick={() => (expanded = !expanded)}
			class="group w-full flex items-center gap-4 p-5 text-left rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-latte-blue dark:focus-visible:outline-ctp-mauve"
		>
			{@render logo()}
			<span class="flex-1 text-slate-700 dark:text-slate-200 leading-relaxed">
				{@html work.summary}
			</span>
			<svg
				class="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400 group-hover:text-latte-blue dark:group-hover:text-ctp-mauve transition-all duration-200 {expanded
					? 'rotate-180'
					: ''}"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</button>
		{#if expanded}
			<div id={panelId} class="px-5 pb-5" transition:slide={{ duration: 250 }}>
				{#each work.roles as role}
					<div class="mt-4 first:mt-1">
						<div
							class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 text-sm"
						>
							<span class="font-semibold text-slate-900 dark:text-slate-200">{role.role}</span>
							<span
								class="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 shrink-0"
								>{role.timespan}</span
							>
						</div>
						<p class="mt-2 text-sm leading-normal text-slate-700 dark:text-slate-300">
							{@html role.description}
						</p>
						{#if role.tags.length > 0}
							<ul class="mt-2 flex flex-wrap">
								{#each role.tags as tag}
									<li class="mr-1.5 mt-2"><TagChip>{tag}</TagChip></li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}
				{#if work.href}
					<div class="mt-4">
						<AnimatedLink href={work.href} showIcon>Website</AnimatedLink>
					</div>
				{/if}
			</div>
		{/if}
	{:else}
		<a
			href={work.href}
			class="group w-full flex items-center gap-4 p-5 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-latte-blue dark:focus-visible:outline-ctp-mauve"
		>
			{@render logo()}
			<span class="flex-1 text-slate-700 dark:text-slate-200 leading-relaxed">
				{@html work.summary}
			</span>
			<svg
				class="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400 group-hover:text-latte-blue dark:group-hover:text-ctp-mauve transition-colors duration-200"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path d="M8.25 4.5l7.5 7.5-7.5 7.5" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</a>
	{/if}
</div>

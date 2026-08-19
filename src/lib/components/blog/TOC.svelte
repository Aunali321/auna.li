<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';

	interface TOCItem {
		title: string;
		id: string;
		level?: number;
		children?: TOCItem[];
	}

	interface Props {
		items?: TOCItem[];
		title?: string;
	}

	let { items = [], title = 'Table of Contents' }: Props = $props();

	let isExpanded = $state(true);

	onMount(() => {
		// Add IDs to all headings based on our TOC items
		addHeadingIds(items);
	});

	function addHeadingIds(tocItems: TOCItem[]) {
		tocItems.forEach((item) => {
			const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
			headings.forEach((heading) => {
				const headingText = heading.textContent
					?.trim()
					.toLowerCase()
					.replace(/[^\w\s-]/g, '')
					.replace(/\s+/g, '-');
				const itemId = item.id.toLowerCase();

				if (headingText === itemId || heading.textContent?.trim() === item.title) {
					heading.id = item.id;
				}
			});

			if (item.children) {
				addHeadingIds(item.children);
			}
		});
	}

	function scrollToSection(id: string) {
		if (!browser) return;

		const element = document.getElementById(id);

		if (element) {
			const headerOffset = 100;
			const elementPosition = element.getBoundingClientRect().top;
			const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

			window.scrollTo({
				top: offsetPosition,
				behavior: 'smooth'
			});

			// Update URL without jumping
			history.replaceState(null, '', `#${id}`);
		}
	}
</script>

<nav
	class="my-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 overflow-hidden"
>
	<button
		type="button"
		class="w-full flex items-center justify-between gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors"
		onclick={() => (isExpanded = !isExpanded)}
	>
		<div class="flex items-center gap-2">
			<span class="text-lg">📑</span>
			<span class="font-semibold text-gray-800 dark:text-gray-200">{title}</span>
		</div>
		<svg
			class="w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ease-out"
			class:rotate-180={isExpanded}
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
		</svg>
	</button>

	{#if isExpanded}
		<div class="px-4 py-3 space-y-1" transition:slide|global={{ duration: 250, easing: cubicOut }}>
			{#each items as item}
				<div>
					<button
						type="button"
						onclick={() => scrollToSection(item.id)}
						class="w-full text-left flex items-center gap-2 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-latte-lavender dark:hover:text-mocha-lavender transition-colors duration-150 cursor-pointer"
					>
						<span
							class="w-2 h-2 rounded-full bg-latte-lavender dark:bg-mocha-lavender flex-shrink-0"
						></span>
						<span>{item.title}</span>
					</button>
					{#if item.children && item.children.length > 0}
						<div class="ml-6 space-y-1">
							{#each item.children as child}
								<button
									type="button"
									onclick={() => scrollToSection(child.id)}
									class="w-full text-left flex items-center gap-2 py-1 text-sm text-gray-500 dark:text-gray-500 hover:text-latte-lavender dark:hover:text-mocha-lavender transition-colors duration-150 cursor-pointer"
								>
									<span
										class="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500 flex-shrink-0"
									></span>
									<span>{child.title}</span>
								</button>
							{/each}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
</nav>

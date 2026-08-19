<script lang="ts">
	import '../app.postcss';
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import personal_logo from '../assets/personal_logo.png';
	import NavButton from '$lib/components/atoms/NavButton.svelte';
	import ThemeToggle from '$lib/components/atoms/ThemeToggle.svelte';

	let { children }: { children?: import('svelte').Snippet } = $props();
	let hasIconLoaded = $state(false);
	let hidden = $state(true);
	onMount(() => {
		hasIconLoaded = true;
	});
</script>

<svelte:head>
	<title>AunAli K.</title>
	<!-- Default OG Meta Tags -->
	<meta property="og:site_name" content="AunAli K." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://auna.li" />
	<meta property="og:title" content="AunAli K. - AI/ML Tech Lead" />
	<meta
		property="og:description"
		content="AI/ML Tech Lead passionate about building intelligent systems and software."
	/>
	<meta property="og:image" content="https://auna.li/og-image.png" />
	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="AunAli K. - AI/ML Tech Lead" />
	<meta
		name="twitter:description"
		content="AI/ML Tech Lead passionate about building intelligent systems and software."
	/>
	<meta name="twitter:image" content="https://auna.li/og-image.png" />
	<!-- Preload fonts -->
	<link rel="preconnect" href="https://fonts.bunny.net" crossorigin="anonymous" />
	<link
		rel="preload"
		href="https://fonts.bunny.net/css?family=jetbrains-mono:400,500,600,700"
		as="style"
	/>
	<link rel="stylesheet" href="https://fonts.bunny.net/css?family=jetbrains-mono:400,500,600,700" />
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
		integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
		crossorigin="anonymous"
		referrerpolicy="no-referrer"
	/>
</svelte:head>

{#snippet navItems()}
	<div class="hidden md:block">
		<li>
			<div
				class="block py-2 pr-4 pl-3 md:p-0 rounded md:border-0 hover:text-latte-lavender dark:hover:text-ctp-mauve"
			>
				<ThemeToggle />
			</div>
		</li>
	</div>
	<NavButton href="/">Home</NavButton>
	<NavButton href="/projects">Projects</NavButton>
	<NavButton href="/blog">Blog</NavButton>
	<NavButton href="/contact">Contact</NavButton>
{/snippet}

<nav
	class="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-gray-100 dark:border-gray-700 lg:px-60 md:px-12 py-3 px-6 md:py-6"
>
	<div class="mx-auto flex flex-wrap justify-between items-center container">
		<div class="nav flex justify-between w-full md:w-auto md:block">
			<a href="/" class="flex items-center">
				{#if hasIconLoaded}
					<div class="container">
						<img
							src={personal_logo}
							alt=""
							class="rounded-full w-10 h-10 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 avatar mr-3 hover:rotate-360 transition duration-1000 ease-in-out h-12 w-12 md:h-16 md:w-16"
						/>
					</div>
				{:else}
					<div
						class="animate-spin rounded-full h-12 w-12 md:h-16 md:w-16 border-t-2 border-b-2 border-gray-900 dark:border-gray-100"
					></div>
				{/if}
			</a>
			<div class="end-nav flex list-none">
				<div class="block md:hidden">
					<li>
						<div class="block py-2 pr-4 pl-3 md:p-0 rounded md:border-0">
							<ThemeToggle />
						</div>
					</li>
				</div>
				<button
					type="button"
					aria-label="Open main menu"
					onclick={() => (hidden = !hidden)}
					class="focus:outline-none whitespace-normal m-0.5 rounded-lg focus:ring-2 p-1.5 focus:ring-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 ml-3 md:hidden"
				>
					<span class="sr-only">Open main menu</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						class="h-6 w-6 shrink-0"
						aria-label="bars 3"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="2"
					>
						<path
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					</svg>
				</button>
			</div>
		</div>

		{#if !hidden}
			<div
				class="w-full md:block md:w-auto"
				transition:slide={{ delay: 250, duration: 500, easing: quintOut }}
			>
				<ul
					class="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-400 rounded-lg border border-gray-100 dark:border-gray-700 text-xl md:text-2xl flex space-x-8 space-y-4 md:space-y-0 pb-4 justify-center items-center flex-col my-3 md:m-0 md:flex-row"
				>
					{@render navItems()}
				</ul>
			</div>
		{:else}
			<div class="w-full md:block md:w-auto" hidden>
				<ul
					class="text-xl md:text-2xl flex space-x-8 space-y-4 md:space-y-0 pb-4 justify-center items-center flex-col my-3 md:m-0 md:flex-row"
				>
					{@render navItems()}
				</ul>
			</div>
		{/if}
	</div>
</nav>

{@render children?.()}

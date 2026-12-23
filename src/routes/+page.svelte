<script lang="ts">
	import { fade, blur, slide } from 'svelte/transition';
	import { quadInOut } from 'svelte/easing';
	import { onMount } from 'svelte';
	import CircularButton from '#lib/components/atoms/CircularButton.svelte';
	import WorkCard from '#lib/components/atoms/WorkCard.svelte';
	import BottomLine from '#lib/components/atoms/BottomLine.svelte';
	import { user } from '../data/Data';
	let animate = $state(false);

	const helloInDifferentLanguages = [
		'Hi',
		'नमस्ते',
		'પધારો',
		'سَلَام',
		'Hola',
		'Cześć',
		'God dag',
		'Bonjour',
		'Merhaba',
		'こんにちは',
		'Guten Tag'
	];

	let currentHello = $state(helloInDifferentLanguages[0]);
	let currentIndex = 0;

	// update the hello text with the next language
	function updateHelloText() {
		currentIndex = (currentIndex + 1) % helloInDifferentLanguages.length;
		currentHello = helloInDifferentLanguages[currentIndex];
	}
	onMount(() => {
		animate = true;
		setInterval(updateHelloText, 2000);
	});
</script>

<section class="pt-28 dark:bg-gray-900 mocha">
	{#if animate}
		<div
			class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16"
			transition:blur={{ duration: 500 }}
		>
			<div class="flex justify-center">
				<h1
					class="mb-4 text-4xl p-0 font-bold md:text-6xl lg:text-8xl dark:text-white flex flex-col-reverse"
				>
					{#key currentHello}
						{#if currentHello}
							<span
								class="py-2 text-latte-blue dark:text-ctp-mauve text-center"
								transition:slide|global={{ duration: 1000, easing: quadInOut }}
								>{currentHello}! &nbsp
							</span>
						{/if}
					{/key}
				</h1>
				<h1 class="mb-4 text-4xl py-2 font-bold md:text-6xl lg:text-8xl dark:text-white sticky">
					I'm {user.name}
				</h1>
			</div>

			<p
				class="mb-8 text-2xl font-normal md:text-3xl lg:text-4xl sm:px-16 lg:px-48 dark:text-gray-200"
			>
				{user.role}
			</p>
		</div>

		<div
			class="flex items-center justify-center gap-4 flex-wrap"
			transition:fade={{ duration: 700 }}
		>
			<CircularButton size="md" href="/projects">Projects</CircularButton>
			<CircularButton size="md" href="/contact">Connect with me</CircularButton>
		</div>
	{/if}
</section>

<section class="px-4 md:px-8 pt-16 pb-8 dark:bg-gray-900">
	<div class="max-w-4xl mx-auto space-y-14">
		<div>
			<h2
				class="mb-4 text-sm font-bold uppercase tracking-widest text-latte-blue dark:text-ctp-mauve"
			>
				About
			</h2>
			<div
				class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md p-6 space-y-4 text-slate-700 dark:text-slate-200 leading-relaxed"
			>
				{#each user.intro as paragraph}
					<p>{@html paragraph}</p>
				{/each}
			</div>
		</div>

		<div>
			<h2
				class="mb-4 text-sm font-bold uppercase tracking-widest text-latte-blue dark:text-ctp-mauve"
			>
				Work
			</h2>
			<div class="space-y-5">
				{#each user.work as work}
					<WorkCard {work} />
				{/each}
			</div>
		</div>

		<div class="grid md:grid-cols-2 gap-x-5 gap-y-14 items-stretch">
			<div class="flex flex-col">
				<h2
					class="mb-4 text-sm font-bold uppercase tracking-widest text-latte-blue dark:text-ctp-mauve"
				>
					Education
				</h2>
				<div
					class="flex-1 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md p-6"
				>
					<ul class="space-y-4">
						{#each user.education as education}
							<li class="text-sm text-slate-700 dark:text-slate-300">
								<a
									href={education.href}
									class="block font-medium text-slate-900 dark:text-slate-200 hover:text-latte-lavender dark:hover:text-mocha-lavender"
									>{education.name}</a
								>
								<span class="block mt-0.5">{education.school}</span>
								<span
									class="block mt-0.5 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400"
									>{education.timespan}</span
								>
							</li>
						{/each}
					</ul>
				</div>
			</div>
			<div class="flex flex-col">
				<h2
					class="mb-4 text-sm font-bold uppercase tracking-widest text-latte-blue dark:text-ctp-mauve"
				>
					Skills
				</h2>
				<div
					class="flex-1 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md p-6"
				>
					<ul class="flex flex-wrap gap-2">
						{#each user.skills as skill}
							<li>
								<a
									href={skill.site}
									class="flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 px-3 py-1 text-sm text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors"
								>
									<img src={skill.icon} alt="" class="h-4 w-4" loading="lazy" />
									{skill.name}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</div>
	<BottomLine />
</section>

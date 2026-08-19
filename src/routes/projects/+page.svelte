<script lang="ts">
	import ProjectCards from '$lib/components/ProjectCards.svelte';
	import BottomLine from '$lib/components/atoms/BottomLine.svelte';
</script>

<svelte:head>
	<title>Projects | AunAli K.</title>
	<meta name="description" content="Personal projects across AI, self-hosted software, and apps." />
</svelte:head>

<section class="py-12 latte dark:bg-gray-900 dark:mocha">
	<div class="max-w-5xl mx-auto px-4 md:px-8">
		<div class="text-center mb-10">
			<h1
				class="text-3xl md:text-4xl font-bold uppercase tracking-widest text-latte-blue dark:text-ctp-mauve mb-3"
			>
				Projects
			</h1>
			<p class="text-gray-600 dark:text-gray-400">
				Personal projects across AI, self-hosted software, and apps. All open source on
				<a
					href="https://github.com/Aunali321"
					class="font-medium text-latte-blue dark:text-ctp-mauve hover:underline underline-offset-4"
					>GitHub</a
				>.
			</p>
		</div>
		<ProjectCards />
	</div>
	<BottomLine />
</section>

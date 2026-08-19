<script lang="ts">
	import ProjectCard from './atoms/ProjectCard.svelte';
	import { user } from '../../data/Data';

	const categories = [...new Set(user.projects.map((p) => p.category))];
</script>

<div class="projects mt-8 space-y-10">
	{#each categories as category}
		<section>
			<h2
				class="mb-4 text-sm font-bold uppercase tracking-widest text-latte-blue dark:text-ctp-mauve"
			>
				{category}
			</h2>
			<div class="grid md:grid-cols-2 gap-5">
				{#each user.projects.filter((p) => p.category === category) as project}
					<ProjectCard {project} />
				{/each}
			</div>
		</section>
	{/each}
</div>

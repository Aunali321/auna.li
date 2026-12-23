<script lang="ts">
	import ProjectCard from './atoms/ProjectCard.svelte';
	import { user } from '../../data/Data';
</script>

<div class="projects mt-8 grid md:grid-cols-2 gap-5">
	{#each user.projects as project}
		<ProjectCard {project} />
	{/each}
</div>

<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	interface Media {
		id: string;
		slug: string;
		thumbnailUrl: string;
		type: string;
		title: string;
	}
	export let media: Media;

	const dispatch = createEventDispatcher();

	function readBook() {
		// console.log(`http://localhost:3000/${media.files[0]?.path}`);
		dispatch('readPdf', {
			title: media.title,
			pdfUrl: `http://localhost:3000/${media.files[0]?.path}`
		});
	}

	function readVideo() {
		// not implemented yet
	}

	function readPodcast() {
		// not implemented yet
	}
</script>

<div class="card bg-base-200 overflow-hidden shadow-xl">
	<figure class="flex h-64 items-center justify-center bg-white">
		<img
			src={media.thumbnailUrl}
			alt={media.title}
			class="h-full w-full object-contain {media.type === 'BOOK' ? 'aspect-[3/4]' : 'aspect-video'}"
		/>
	</figure>
	<div class="card-body p-4">
		<h2 class="card-title text-sm">{media.title}</h2>
		<div class="card-actions justify-end">
			<div class="badge badge-outline text-xs">{media.type}</div>
		</div>
	</div>

	<a href={`/library/${media.slug}`} class="btn btn-primary m-4"> Consulter </a>
	<!-- 
	{#if media.type === 'BOOK'}
		<button on:click={readBook} class="btn btn-primary"> Lire le livre </button>
	{:else if media.type === 'VIDEO_COURSE'}
		<button class="btn btn-secondary" on:click={readVideo}> Regarder le cours </button>
	{:else if media.type === 'PODCAST'}
		<button class="btn btn-accent" on:click={readPodcast}> Écouter l'épisode </button>
	{:else}
		<button class="btn btn-ghost" disabled> Format inconnu </button>
	{/if} -->
</div>

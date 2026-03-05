<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	interface Media {
		id: string;
		thumbnailUrl: string;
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

	<button on:click={readBook} class="btn btn-primary"> Lire le livre </button>
</div>

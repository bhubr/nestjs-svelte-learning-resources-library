<script>
	import { onMount } from 'svelte';
	import { playerStore } from '$lib/playerStore';
	import ChapterList from '$lib/components/ChapterList.svelte';
	import PDFViewer from '$lib/components/PDFViewer.svelte';

	export let data; // Données récupérées par ton +page.ts (via ton API NestJS)
	const { media } = data;

	onMount(() => {
		if (data.media.type === 'VIDEO_COURSE') {
			playerStore.update((s) => ({
				...s,
				// url: media.url,
				url: `http://localhost:3000/${media.chapters[0]?.subchapters[0]?.videoPath}`,
				title: media.title,
				isOpen: true,
				isMaximized: true
			}));
		}
	});
</script>

<div class="container mx-auto p-6">
	{#if media.type === 'BOOK'}
		<h1 class="mb-4 text-3xl font-bold">{media.title}</h1>
		<PDFViewer url={`http://localhost:3000/${media.files[0]?.path}`} title={media.title} />
	{:else if media.type === 'VIDEO_COURSE'}
		<div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
			<div class="lg:col-span-2">
				<!-- <VideoPlayer url={media.url} /> -->
				<h1 class="mt-4 text-2xl font-bold">{media.title}</h1>
				<p class="text-slate-600">{media.description}</p>
			</div>

			<aside class="rounded-xl border border-slate-200 bg-slate-50 p-4">
				<h2 class="mb-4 text-lg font-bold">Chapitres</h2>
				<ChapterList chapters={media.chapters} />
			</aside>
		</div>
	{/if}
</div>

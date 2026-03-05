<script lang="ts">
	import PDFModal from '$lib/components/PDFModal.svelte';
	import Card from '../../lib/components/Card.svelte';

	interface SelectedBook { title: string; pdfUrl: string }
	interface EventDetail { detail: SelectedBook }
	export let data;

	let selectedPdfBook: SelectedBook = {
		title: '',
		pdfUrl: '',
	};
	let isModalOpen = false;


	const onReadPdf = (evt: EventDetail) => {
		const { pdfUrl, title } = evt.detail;
		selectedPdfBook.pdfUrl = pdfUrl;
		selectedPdfBook.title = title;
		isModalOpen = true;
	};
</script>

<h1>Library</h1>
<ul>
	<div class="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
		{#each data.medias as media}
			<Card {media} on:readPdf={onReadPdf} />
		{/each}
	</div>
	<PDFModal
		bind:open={isModalOpen}
		url={selectedPdfBook.pdfUrl}
		title={selectedPdfBook.title}
		on:close={() => (isModalOpen = false)}
	/>
</ul>

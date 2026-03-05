<script lang="ts">
	import PDFModal from '$lib/components/PDFModal.svelte';
	import Card from '../../lib/components/Card.svelte';
	export let data;

	let selectedPdf = 'http://localhost:3000/javacookbookfifthedition_preview.pdf';
	let isModalOpen = false;
</script>

<h1>Library</h1>
<ul>
	<div class="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
		{#each data.medias as media}
			<Card {media} />
		{/each}
	</div>
	<PDFModal
		bind:open={isModalOpen}
		url={selectedPdf}
		title="Effective TypeScript"
		on:close={() => (isModalOpen = false)}
	/>

	<button on:click={() => (isModalOpen = true)} class="btn btn-primary"> Lire le livre </button>
</ul>

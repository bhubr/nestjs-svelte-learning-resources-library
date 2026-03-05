<script lang="ts">
	import Card from "../../lib/components/Card.svelte";
	export let data;
</script>

<h1>Library</h1>
<ul>
<div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
	{#each data.medias as media}
	<Card {media} />
	{/each}
	</div>
</ul>

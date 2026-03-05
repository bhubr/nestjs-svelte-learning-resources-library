<script lang="ts">
	export let data;
</script>

<h1>Library</h1>
<ul>
	{#each data.medias as book}
		<li>{book.title}</li>
	{/each}
</ul>

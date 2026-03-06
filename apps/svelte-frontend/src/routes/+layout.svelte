<script lang="ts">
	import '../app.css';
	import Player from '$lib/components/Player.svelte';
	import { playerStore } from '$lib/playerStore';
</script>

<div class="navbar bg-base-300 shadow-lg">
	<div class="flex-1">
		<a href="/library" class="btn btn-ghost text-xl">Radio-Médiathèque</a>
	</div>
	<div class="flex-none gap-2">
		<input
			type="text"
			placeholder="Recherche (Elastic)..."
			class="input input-bordered w-24 md:w-auto"
		/>
	</div>
</div>

<div class="flex h-screen overflow-hidden">
	<!-- <aside class="w-64 bg-base-200 hidden md:block p-4">
    <ul class="menu">
      <li class="menu-title">Filtres</li>
      <li><a>📚 Livres</a></li>
      <li><a>🎥 Vidéos</a></li>
    </ul>
  </aside> -->

	<main class="bg-base-100 flex-1 overflow-y-auto p-6">
		<slot></slot>
	</main>
</div>

{#if $playerStore.isOpen}
	<div class="fixed bottom-4 right-4 z-50 w-80 transition-all duration-300">
		<div class="rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
			<div class="mb-2 flex items-center justify-between px-2">
				<span class="truncate text-xs font-bold">{$playerStore.title}</span>
				<button on:click={() => ($playerStore.isOpen = false)} class="text-slate-400">×</button>
			</div>
			<Player />
		</div>
	</div>
{/if}

<div
	class="bg-neutral text-neutral-content fixed bottom-0 flex w-full items-center justify-between p-4"
>
	<span>Direct : Initiation Rust...</span>
	<button class="btn btn-primary btn-sm">|| Pause</button>
</div>

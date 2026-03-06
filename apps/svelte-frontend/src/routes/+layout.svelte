<script lang="ts">
import "../app.css";
</script>

<div class="navbar bg-base-300 shadow-lg">
  <div class="flex-1">
    <a href="/library" class="btn btn-ghost text-xl">Radio-Médiathèque</a>
  </div>
  <div class="flex-none gap-2">
    <input type="text" placeholder="Recherche (Elastic)..." class="input input-bordered w-24 md:w-auto" />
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

  <main class="flex-1 overflow-y-auto p-6 bg-base-100">
    <slot></slot> </main>
</div>

<div class="fixed bottom-0 w-full bg-neutral text-neutral-content p-4 flex justify-between items-center">
  <span>Direct : Initiation Rust...</span>
  <button class="btn btn-primary btn-sm">|| Pause</button>
</div>

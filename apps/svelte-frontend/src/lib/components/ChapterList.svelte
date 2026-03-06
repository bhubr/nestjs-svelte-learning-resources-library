<script lang="ts">
  export let chapters: any[] = [];
</script>

<!-- This will display a list of chapters, keep in mind that each chapter has its chapters under subchapters prop -->
<div class="flex flex-col gap-4">
  {#each chapters as chapter}
    <div class="p-4 bg-slate-50 rounded-lg border border-slate-200">
      <h3 class="font-bold text-lg">{chapter.title}</h3>
      {#if chapter.subchapters && chapter.subchapters.length > 0}
        <ul class="list-disc list-inside mt-2">
          {#each chapter.subchapters as subchapter}
            <li>{subchapter.title}</li>
          {/each}
        </ul>
      {/if}
    </div>
  {/each}
</div>
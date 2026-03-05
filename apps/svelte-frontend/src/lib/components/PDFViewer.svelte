<script>
  export let url = "";
  export let title = "Document PDF";
  
  // Petit helper pour s'assurer que l'URL est bien formée
  $: pdfUrl = url ? `${url}#toolbar=0&navpanes=0` : "";
</script>

<div class="flex flex-col w-full h-full bg-slate-100 rounded-lg overflow-hidden border border-slate-200 shadow-sm">
  {#if url}
    <object
      data={pdfUrl}
      type="application/pdf"
      class="w-full h-[600px] md:h-[800px]"
    >
      <div class="flex flex-col items-center justify-center h-full p-8 text-center bg-white">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-slate-600 mb-4">L'aperçu PDF n'est pas disponible sur votre navigateur.</p>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors shadow-md"
        >
          Télécharger le PDF
        </a>
      </div>
    </object>
  {:else}
    <div class="flex items-center justify-center h-64 bg-slate-50 text-slate-400 italic">
      Aucun document sélectionné
    </div>
  {/if}
</div>
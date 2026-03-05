<script>
	import { createEventDispatcher } from 'svelte';
	import PDFViewer from './PDFViewer.svelte'; // On réutilise ton viewer précédent

	export let open = false;
	export let url = '';
	export let title = '';

	const dispatch = createEventDispatcher();
	let dialog;

	// On synchronise la prop 'open' avec l'API native du <dialog>
	$: if (dialog) {
		if (open) dialog.showModal();
		else dialog.close();
	}

	function close() {
		dispatch('close');
	}
</script>

<!-- svelte-ignore a11y-click-events-have-key-events -->
<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
<dialog
	bind:this={dialog}
	on:close={close}
	on:click|self={close}
	class="w-11/12 max-w-5xl overflow-hidden rounded-xl p-0 shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
>
	<div class="flex h-[90vh] flex-col bg-white">
		<div class="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
			<h3 class="truncate text-lg font-semibold text-slate-800">{title}</h3>
			<button
				on:click={close}
				class="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		</div>

		<div class="flex-1 overflow-hidden bg-slate-50 p-2">
			<PDFViewer {url} {title} />
		</div>
	</div>
</dialog>

<style>
	/* Animation d'entrée */
	dialog[open] {
		animation: zoom 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	@keyframes zoom {
		from {
			transform: scale(0.95);
			opacity: 0;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}
	/* Style du backdrop (Tailwind ne le gère pas toujours par défaut sur dialog) */
	dialog::backdrop {
		background: rgba(15, 23, 42, 0.5);
		backdrop-filter: blur(4px);
	}
</style>

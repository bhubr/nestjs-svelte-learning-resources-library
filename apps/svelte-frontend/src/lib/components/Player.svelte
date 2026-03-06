<script>
	import { onMount, onDestroy } from 'svelte';
	import { playerStore } from '$lib/playerStore';
	import 'plyr/dist/plyr.css';

	let videoElement;
	let player;

	onMount(async () => {
		// dynamic import is needed to avoid SSR issues with Plyr
		const { default: Plyr } = await import('plyr');

		player = new Plyr(videoElement, {
			controls: ['play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen'],
			seekTime: 15
		});

		player.on('timeupdate', () => {
			$playerStore.currentTime = player.currentTime;
		});
	});

	onDestroy(() => {
		if (player) player.destroy();
	});
</script>

<div class="video-container overflow-hidden rounded-lg bg-black shadow-2xl">
	{#key $playerStore.url}
		<video bind:this={videoElement} src={$playerStore.url} playsinline controls></video>
	{/key}
</div>

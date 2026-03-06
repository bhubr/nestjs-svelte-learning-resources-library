import { writable } from 'svelte/store';

export interface PlayerState {
  url: string;
  type: 'video' | 'audio';
  title: string;
  isOpen: boolean;
  currentTime: number;
  isMaximized: boolean;
}

export const playerStore = writable<PlayerState>({
  url: ' ',
  // url: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4',
  type: 'video',
  title: 'Vidéo de test',
  isOpen: true,
  currentTime: 0,
  isMaximized: false
});
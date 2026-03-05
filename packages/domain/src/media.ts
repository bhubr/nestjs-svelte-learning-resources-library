// packages/domain/src/media.ts

export type MediaType = 'VIDEO_COURSE' | 'BOOK' | 'PODCAST';

export interface BaseMedia {
  id: string;
  title: string;
  type: MediaType;
  thumbnailUrl: string;
}

export interface VideoCourse extends BaseMedia {
  type: 'VIDEO_COURSE';
  duration: number;
  // chapters: Chapter[]; // Liste simple
}

export interface Podcast extends BaseMedia {
  type: 'PODCAST';
  // episodes: Episode[]; // Liste d'épisodes, eux-mêmes potentiellement chapitrés
}

export interface Book extends BaseMedia {
  type: 'BOOK';
  author: string;
  isbn10?: string;
  isbn13?: string;
  pageCount: number;
}

export type Media = VideoCourse | Podcast | Book;
// packages/domain/src/media.ts

export type MediaType = 'VIDEO_COURSE' | 'BOOK' | 'PODCAST';

export interface BaseMedia {
  id: string;
  title: string;
  description: string;
  type: MediaType;
  thumbnailUrl: string;
}

interface Chapter {
  parent: Chapter | null;
  title: string;
  duration: string;
  media: MediaFile;
}

interface Episode {
  title: string;
  duration: string;
}

export interface VideoCourse extends BaseMedia {
  type: 'VIDEO_COURSE';
  duration: number;
  chapters: Chapter[];
}

export interface Podcast extends BaseMedia {
  type: 'PODCAST';
  episodes: Episode[];
}

export interface MediaFile {
  mimeType: string;
  path: string;
}

export interface Book extends BaseMedia {
  type: 'BOOK';
  author: string;
  isbn10?: string;
  isbn13?: string;
  pageCount: number;
  files: MediaFile[];
}

export interface BookMetadata {
  author: string;
  isbn10?: string;
  isbn13?: string;
  pageCount: number;
  files: MediaFile[];
}

export interface VideCourseMetadata {
  duration: number;
  chapters: Chapter[];
}

export interface PodcastMetadata {
  episodes: Episode[];
}


export type Media = VideoCourse | Podcast | Book;
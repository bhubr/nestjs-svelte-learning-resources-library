import { Injectable } from '@nestjs/common';
import { Media } from '@nestjs-svelte-learning-resources-library/domain';

@Injectable()
export class LibraryService {
  async getMedias(): Promise<Media[]> {
    const medias: Media[] = await Promise.resolve([
      {
        id: 'V1StGXR8_Z5jd',
        title: 'Effective TypeScript',
        type: 'BOOK',
        author: ' Dan VanderKam',
        isbn10: '1098155068',
        isbn13: '978-1098155063',
        pageCount: 401,
        thumbnailUrl: 'https://effectivetypescript.com/images/cover-2e.jpg',
      } as Media,
    ]);

    return medias;
  }
}

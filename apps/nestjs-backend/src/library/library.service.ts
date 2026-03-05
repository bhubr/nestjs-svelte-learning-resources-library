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
        author: 'Dan VanderKam',
        isbn10: '1098155068',
        isbn13: '978-1098155063',
        pageCount: 401,
        thumbnailUrl: 'https://effectivetypescript.com/images/cover-2e.jpg',
      } as Media,
      {
        id: 'V1StGXR8_Z5je',
        title: 'TypeScript Quickly',
        type: 'BOOK',
        author: 'Yakov Fain and Anton Moiseev',
        isbn13: '978-1617295942',
        pageCount: 488,
        thumbnailUrl:
          'https://images.manning.com/264/352/resize/book/4/04b9267-ee57-4e89-868d-2597fd20d08d/Fain-TSQuickly-HI.png',
      } as Media,
      {
        id: 'V1StGXR8_Z5jf',
        title: 'Java Cookbook 5th Ed.',
        type: 'BOOK',
        author: 'Ian F. Darwin',
        isbn13: '978-1098169930',
        pageCount: 1169,
        thumbnailUrl:
          'https://hb.imgix.net/ec0a7e01950b89ff4f81d8fa86d4bb25305d3ca3.png?auto=compress,format&dpr=2&fit=clip&h=218&w=150&s=0ca2e3693f6eca85bbfb255c7b006a8b',
      } as Media,
      {
        id: 'V1StGXR8_Z5jg',
        title: 'Unit Testing for Typescript & NodeJs Developers with Jest',
        type: 'VIDEO_COURSE',
        author: 'Alex Dan',
        duration: 690, // minutes
        thumbnailUrl:
          'https://img-c.udemycdn.com/course/240x135/3564139_5c5d_7.jpg',
      } as Media,
    ]);

    return medias;
  }
}

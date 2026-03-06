import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Media,
  MediaFile,
} from '@nestjs-svelte-learning-resources-library/domain';
import { MediaEntity } from './media.entity';
import { BookEntity } from './book.entity';
import { VideoCourseEntity } from './video-course.entity';
import { PodcastEntity } from './podcast.entity';

@Injectable()
export class LibraryService implements OnModuleInit {
  constructor(
    @InjectRepository(MediaEntity)
    private readonly mediaRepository: Repository<MediaEntity>,
  ) {}

  async onModuleInit() {
    const count = await this.mediaRepository.count();
    if (count === 0) {
      await this.seed();
    }
  }

  private async seed() {
    console.log('🌱 Seeding database...');

    const initialData = [
      // Utilise directement tes classes d'entités pour que TypeORM
      // sache quel ChildEntity instancier
      this.mediaRepository.create({
        id: 'V1StGXR8_Z5jd',
        title: 'Effective TypeScript',
        slug: 'effective-typescript',
        description: 'lorem ipsum',
        type: 'BookEntity',
        author: 'Dan VanderKam',
        pageCount: 401,
        thumbnailUrl: 'https://effectivetypescript.com/images/cover-2e.jpg',
        files: [],
      } as BookEntity),

      this.mediaRepository.create({
        id: 'V1StGXR8_Z5je',
        title: 'TypeScript Quickly',
        slug: 'typescript-quickly',
        description: 'lorem ipsum',
        type: 'BookEntity',
        author: 'Yakov Fain and Anton Moiseev',
        isbn13: '978-1617295942',
        pageCount: 488,
        thumbnailUrl:
          'https://images.manning.com/264/352/resize/book/4/04b9267-ee57-4e89-868d-2597fd20d08d/Fain-TSQuickly-HI.png',
        files: [],
      } as BookEntity),

      this.mediaRepository.create({
        id: 'V1StGXR8_Z5jf',
        title: 'Java Cookbook 5th Ed.',
        slug: 'java-cookbook-5th-edition',
        description: 'lorem ipsum',
        type: 'BookEntity',
        author: 'Ian F. Darwin',
        isbn13: '978-1098169930',
        pageCount: 1169,
        thumbnailUrl:
          'https://hb.imgix.net/ec0a7e01950b89ff4f81d8fa86d4bb25305d3ca3.png?auto=compress,format&dpr=2&fit=clip&h=218&w=150&s=0ca2e3693f6eca85bbfb255c7b006a8b',
        files: [
          {
            mimeType: 'application/pdf',
            path: 'javacookbookfifthedition_preview.pdf',
          },
        ],
      } as BookEntity),

      this.mediaRepository.create({
        id: 'V1StGXR8_Z5jg',
        title: 'Unit Testing with Jest',
        description: 'lorem ipsum',
        type: 'VideoCourseEntity',
        author: 'Alex Dan',
        duration: 690,
        thumbnailUrl:
          'https://img-c.udemycdn.com/course/240x135/3564139_5c5d_7.jpg',
      } as VideoCourseEntity),

      // ... ajoute les autres ici
    ];

    await this.mediaRepository.save(initialData);
    console.log('✅ Seeding complete.');
  }

  async getMedias(): Promise<Media[]> {
    const entities = await this.mediaRepository.find();
    console.log('>> entities', entities);

    return entities.map((entity) => this.mapToDomain(entity));
  }

  async getMediaBySlug(slug: string): Promise<Media> {
    const entity = await this.mediaRepository.findOne({ where: { slug } });
    if (!entity) {
      throw new Error(`Media with slug "${slug}" not found`);
    }
    return this.mapToDomain(entity);
  }

  private mapToDomain(entity: MediaEntity): Media {
    // On extrait les champs communs
    const base = {
      id: entity.id,
      title: entity.title,
      slug: entity.slug,
      description: entity.description,
      thumbnailUrl: entity.thumbnailUrl ?? '',
    };

    if ('pageCount' in entity && 'files' in entity) {
      return {
        ...base,
        type: 'BOOK',
        author: entity.author || 'Inconnu',
        pageCount: (entity as BookEntity).pageCount || 0,
        files: (entity as BookEntity).files as MediaFile[],
      };
    }

    if ('chapters' in entity) {
      return {
        ...base,
        type: 'VIDEO_COURSE',
        duration: (entity as VideoCourseEntity).duration || 0,
        chapters: (entity as VideoCourseEntity).chapters || [],
      };
    }

    if ('episodes' in entity) {
      return {
        ...base,
        type: 'PODCAST',
        episodes: (entity as PodcastEntity).episodes || [],
      };
    }

    throw new Error(`Type de média inconnu: ${Object.keys(entity).join(', ')}`);
  }
}

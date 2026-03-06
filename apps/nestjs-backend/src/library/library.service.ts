import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { nanoid } from 'nanoid';
import {
  Media,
  MediaFile,
} from '@nestjs-svelte-learning-resources-library/domain';
import { MediaEntity } from './media.entity';
import { BookEntity } from './book.entity';
import { VideoCourseEntity } from './video-course.entity';
import { PodcastEntity } from './podcast.entity';

import { books } from '../seed/books';
import { packtCourses } from '../seed/courses-packt';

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

    const combinedItems = [
      ...books.map((b) => ({ ...b, type: 'BookEntity' })),
      ...packtCourses.map((c) => ({ ...c, type: 'VideoCourseEntity' })),
    ];

    const initialData = combinedItems.map((item) =>
      this.mediaRepository.create({
        id: nanoid(10),
        ...item,
      }),
    );

    await this.mediaRepository.save(initialData);
    console.log('✅ Seeding complete.');
  }

  async getMedias(): Promise<Media[]> {
    const entities = await this.mediaRepository.find();
    console.log('>> entities', entities);

    return entities.map((entity) => this.mapToDomain(entity));
  }

  private mapToDomain(entity: MediaEntity): Media {
    // On extrait les champs communs
    const base = {
      id: entity.id,
      title: entity.title,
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

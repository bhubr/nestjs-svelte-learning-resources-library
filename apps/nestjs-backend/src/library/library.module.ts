import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibraryController } from './library.controller';
import { LibraryService } from './library.service';
import { MediaEntity } from './media.entity';
import { PodcastEntity } from './podcast.entity';
import { VideoCourseEntity } from './video-course.entity';
import { BookEntity } from './book.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MediaEntity,
      BookEntity,
      VideoCourseEntity,
      PodcastEntity,
    ]),
  ],
  providers: [LibraryService],
  controllers: [LibraryController],
})
export class LibraryModule {}

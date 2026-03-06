import { Controller, Get, Param } from '@nestjs/common';
import { LibraryService } from './library.service';
import { Media } from '@nestjs-svelte-learning-resources-library/domain';

@Controller('library')
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @Get('/:slug')
  getMediaBySlug(@Param('slug') slug: string): Promise<Media> {
    return this.libraryService.getMediaBySlug(slug);
  }

  @Get('/')
  getMedias(): Promise<Media[]> {
    return this.libraryService.getMedias();
  }
}

import { Controller, Get } from '@nestjs/common';
import { LibraryService } from './library.service';
import { Media } from '@nestjs-svelte-learning-resources-library/domain';

@Controller('library')
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @Get('/')
  getMedias(): Promise<Media[]> {
    return this.libraryService.getMedias();
  }
}

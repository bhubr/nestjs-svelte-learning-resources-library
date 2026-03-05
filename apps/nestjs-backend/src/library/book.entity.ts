import { ChildEntity, Column } from 'typeorm';
import { MediaEntity } from './media.entity';

@ChildEntity()
export class BookEntity extends MediaEntity {
  @Column({ type: 'integer' })
  pageCount: number;

  @Column({ type: 'jsonb', nullable: true })
  files: any;
}

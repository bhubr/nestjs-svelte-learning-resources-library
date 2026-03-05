import { ChildEntity, Column } from 'typeorm';
import { MediaEntity } from './media.entity';

@ChildEntity()
export class PodcastEntity extends MediaEntity {
  @Column({ type: 'jsonb', nullable: true })
  episodes?: any;
}

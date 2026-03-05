import { ChildEntity, Column } from 'typeorm';
import { MediaEntity } from './media.entity';

@ChildEntity()
export class VideoCourseEntity extends MediaEntity {
  @Column({ type: 'integer' })
  duration: number;

  @Column({ type: 'jsonb', nullable: true })
  chapters?: any;
}

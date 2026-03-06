import { Entity, Column, PrimaryColumn, TableInheritance } from 'typeorm';

@Entity()
@TableInheritance({ column: { type: 'varchar', name: 'type' } })
export class MediaEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  title: string;

  @Column()
  slug: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  author?: string;

  @Column({ nullable: true })
  thumbnailUrl?: string;

  @Column()
  type: string;
}

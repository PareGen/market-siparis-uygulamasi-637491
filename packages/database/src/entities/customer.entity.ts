import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { User } from './user.entity';

@Entity({ name: 'customers' })
export class Customer extends BaseEntity {
  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  address?: string;

}

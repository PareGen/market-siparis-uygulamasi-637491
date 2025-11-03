import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: 'products' })
export class Product extends BaseEntity {
  @Column()
  @Index('idx_products_name')
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'integer' })
  @Index('idx_products_price')
  price!: number;

  @Column({ type: 'integer' })
  stock!: number;

}

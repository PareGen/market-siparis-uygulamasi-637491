import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { Customer } from './customer.entity';
import type { Product } from './product.entity';

@Entity({ name: 'orders' })
export class Order extends BaseEntity {
  @Column({ type: 'integer' })
  quantity!: number;

  @Column({ type: 'enum', enum: ['pending', 'completed', 'cancelled'] })
  @Index('idx_orders_status')
  status!: 'pending' | 'completed' | 'cancelled';

  @Column({ type: 'enum', enum: ['pending', 'paid', 'failed'] })
  @Index('idx_orders_payment_status')
  payment_status!: 'pending' | 'paid' | 'failed';


@Column({ name: 'customer_id' })
  customer_id!: string;

  @Index('idx_orders_customer_id')
  @ManyToOne('Customer', 'orders')
  @JoinColumn({ name: 'customer_id' })
  customer!: Customer;

  @Column({ name: 'product_id' })
  product_id!: string;

  @Index('idx_orders_product_id')
  @ManyToOne('Product', 'orders')
  @JoinColumn({ name: 'product_id' })
  product!: Product;
}

import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export enum OrderStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum OrderPayment_status {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed'
}

export class CreateOrderDto {
  @IsUUID()
  customer_id!: string;

  @IsUUID()
  product_id!: string;

  @IsNumber()
  quantity!: number;

  @IsEnum(OrderStatus)
  status!: OrderStatus;

  @IsEnum(OrderPayment_status)
  payment_status!: OrderPayment_status;
}

export class UpdateOrderDto {
  @IsOptional()
  @IsUUID()
  customer_id?: string | undefined;

  @IsOptional()
  @IsUUID()
  product_id?: string | undefined;

  @IsOptional()
  @IsNumber()
  quantity?: number | undefined;

  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus | undefined;

  @IsOptional()
  @IsEnum(OrderPayment_status)
  payment_status?: OrderPayment_status | undefined;
}

export class OrderResponseDto {
  id!: string;
  customer_id!: string;
  product_id!: string;
  quantity!: number;
  status!: OrderStatus;
  payment_status!: OrderPayment_status;
  createdAt!: Date;
  updatedAt!: Date;
}

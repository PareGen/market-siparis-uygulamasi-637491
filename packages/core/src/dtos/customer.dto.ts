import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export class CreateCustomerDto {
  @IsUUID()
  user_id!: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  address?: string;
}

export class UpdateCustomerDto {
  @IsOptional()
  @IsUUID()
  user_id?: string | undefined;

  @IsOptional()
  @IsOptional()
  @IsString()
  phone?: string | undefined;

  @IsOptional()
  @IsOptional()
  @IsString()
  address?: string | undefined;
}

export class CustomerResponseDto {
  id!: string;
  user_id!: string;
  phone?: string;
  address?: string;
  createdAt!: Date;
  updatedAt!: Date;
}

import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  price!: number;

  @IsNumber()
  stock!: number;
}

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string | undefined;

  @IsOptional()
  @IsOptional()
  @IsString()
  description?: string | undefined;

  @IsOptional()
  @IsNumber()
  price?: number | undefined;

  @IsOptional()
  @IsNumber()
  stock?: number | undefined;
}

export class ProductResponseDto {
  id!: string;
  name!: string;
  description?: string;
  price!: number;
  stock!: number;
  createdAt!: Date;
  updatedAt!: Date;
}

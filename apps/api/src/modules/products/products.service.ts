import { UnitOfWork } from '@/core/database/unit-of-work.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateProductDto, ProductResponseDto, UpdateProductDto } from '@saas-template/core';
import type { Product } from '@saas-template/database';
import { ProductsRepository } from './products.repository';

@Injectable()
export class ProductsService {
  constructor(
    private readonly productsRepository: ProductsRepository,
    private readonly uow: UnitOfWork
  ) {}

  async findAll(userId: string): Promise<ProductResponseDto[]> {
    const products = await this.productsRepository.findAll(userId);
    return products.map((product: Product) => this.toResponseDto(product));
  }

  async findOne(id: string, userId: string): Promise<ProductResponseDto> {
    const product = await this.productsRepository.findById(id, userId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return this.toResponseDto(product);
  }

  async create(userId: string, dto: CreateProductDto): Promise<ProductResponseDto> {
    return this.uow.execute(async () => {
      const product = await this.productsRepository.create(userId, dto);
      return this.toResponseDto(product);
    });
  }

  async update(id: string, userId: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    return this.uow.execute(async () => {
      const product = await this.productsRepository.update(id, userId, dto);
      if (!product) {
        throw new NotFoundException('Product not found');
      }
      return this.toResponseDto(product);
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    return this.uow.execute(async () => {
      const deleted = await this.productsRepository.remove(id, userId);
      if (!deleted) {
        throw new NotFoundException('Product not found');
      }
    });
  }

  private toResponseDto(product: Product): ProductResponseDto {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }
}

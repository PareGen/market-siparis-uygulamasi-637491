import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Product } from '@saas-template/database';
import type { CreateProductDto, UpdateProductDto } from '@saas-template/core';

@Injectable()
export class ProductsRepository extends Repository<Product> {
  constructor(private dataSource: DataSource) {
    super(Product, dataSource.createEntityManager());
  }

  async findAll(userId: string): Promise<Product[]> {
    return this.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string, userId: string): Promise<Product | null> {
    return this.findOne({
      where: { id, userId },
    });
  }

  async create(userId: string, dto: CreateProductDto): Promise<Product> {
    const product = this.create({
      ...dto,
      userId,
    });
    return this.save(product);
  }

  async update(id: string, userId: string, dto: UpdateProductDto): Promise<Product | null> {
    const product = await this.findById(id, userId);
    if (!product) {
      return null;
    }

    Object.assign(product, dto);
    return this.save(product);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const product = await this.findById(id, userId);
    if (!product) {
      return false;
    }

    await this.softRemove(product);
    return true;
  }
}

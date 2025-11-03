import { api } from '@/lib/api';
import type { ProductResponseDto, CreateProductDto, UpdateProductDto } from '@saas-template/core';

export const productsService = {
  async getAll(): Promise<ProductResponseDto[]> {
    const response = await api.get('/products');
    return response.data;
  },

  async getById(id: string): Promise<ProductResponseDto> {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async create(data: CreateProductDto): Promise<ProductResponseDto> {
    const response = await api.post('/products', data);
    return response.data;
  },

  async update(id: string, data: UpdateProductDto): Promise<ProductResponseDto> {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
  },
};

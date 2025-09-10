import axios, { AxiosInstance } from 'axios';
import { InventoryItem, CreateInventoryRequest } from '../types';

export class InventoryRepository {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async findAll(): Promise<InventoryItem[]> {
    const response = await this.api.get('/inventory');
    return response.data;
  }

  async findById(id: string): Promise<InventoryItem> {
    const response = await this.api.get(`/inventory/${id}`);
    return response.data;
  }

  async save(item: CreateInventoryRequest): Promise<InventoryItem> {
    const response = await this.api.post('/inventory', item);
    return response.data;
  }

  async update(id: string, item: Partial<CreateInventoryRequest>): Promise<InventoryItem> {
    const response = await this.api.put(`/inventory/${id}`, item);
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await this.api.delete(`/inventory/${id}`);
  }
}
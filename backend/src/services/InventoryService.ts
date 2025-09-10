import { InventoryRepository } from '../repositories/InventoryRepository';
import { InventoryItem, CreateInventoryRequest, UpdateInventoryRequest } from '../types';

export class InventoryService {
  private repository: InventoryRepository;

  constructor() {
    this.repository = new InventoryRepository();
  }

  async getAllItems(): Promise<InventoryItem[]> {
    return this.repository.findAll();
  }

  async getItemById(id: string): Promise<InventoryItem | null> {
    return this.repository.findById(id);
  }

  async createItem(request: CreateInventoryRequest): Promise<InventoryItem> {
    const item: InventoryItem = {
      id: Date.now().toString(),
      ...request,
      lastUpdated: new Date().toISOString()
    };
    return this.repository.save(item);
  }

  async updateItem(request: UpdateInventoryRequest): Promise<InventoryItem | null> {
    const { id, ...updates } = request;
    const updatedData = {
      ...updates,
      lastUpdated: new Date().toISOString()
    };
    return this.repository.update(id, updatedData);
  }

  async deleteItem(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
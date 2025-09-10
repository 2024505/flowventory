import { InventoryRepository } from '../repositories/InventoryRepository';
import { InventoryItem, CreateInventoryRequest } from '../types';

export class InventoryService {
  private repository: InventoryRepository;

  constructor() {
    this.repository = new InventoryRepository();
  }

  async getAllItems(): Promise<InventoryItem[]> {
    return this.repository.findAll();
  }

  async getItemById(id: string): Promise<InventoryItem> {
    return this.repository.findById(id);
  }

  async createItem(item: CreateInventoryRequest): Promise<InventoryItem> {
    return this.repository.save(item);
  }

  async updateItem(id: string, item: Partial<CreateInventoryRequest>): Promise<InventoryItem> {
    return this.repository.update(id, item);
  }

  async deleteItem(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

// Export singleton instance
export const inventoryService = new InventoryService();
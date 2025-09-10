import { InventoryService } from '../services/api';
import { InventoryItem, CreateInventoryRequest } from '../types';

export class InventoryController {
  private service: InventoryService;

  constructor() {
    this.service = new InventoryService();
  }

  async loadItems(): Promise<InventoryItem[]> {
    try {
      return await this.service.getAllItems();
    } catch (error) {
      console.error('Failed to load inventory items:', error);
      throw new Error('Failed to load inventory items');
    }
  }

  async createItem(item: CreateInventoryRequest): Promise<InventoryItem> {
    try {
      return await this.service.createItem(item);
    } catch (error) {
      console.error('Failed to create inventory item:', error);
      throw new Error('Failed to create inventory item');
    }
  }

  async updateItem(id: string, item: Partial<CreateInventoryRequest>): Promise<InventoryItem> {
    try {
      return await this.service.updateItem(id, item);
    } catch (error) {
      console.error('Failed to update inventory item:', error);
      throw new Error('Failed to update inventory item');
    }
  }

  async deleteItem(id: string): Promise<void> {
    try {
      await this.service.deleteItem(id);
    } catch (error) {
      console.error('Failed to delete inventory item:', error);
      throw new Error('Failed to delete inventory item');
    }
  }
}
import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { InventoryService } from '../services/InventoryService';
import { CreateInventoryRequest, UpdateInventoryRequest } from '../types';

export class InventoryController {
  private service: InventoryService;

  constructor() {
    this.service = new InventoryService();
  }

  async getAll(): Promise<APIGatewayProxyResult> {
    try {
      const items = await this.service.getAllItems();
      return this.success(items);
    } catch (error) {
      return this.error('Failed to get inventory items', 500);
    }
  }

  async getById(id: string): Promise<APIGatewayProxyResult> {
    try {
      const item = await this.service.getItemById(id);
      if (!item) {
        return this.error('Item not found', 404);
      }
      return this.success(item);
    } catch (error) {
      return this.error('Failed to get inventory item', 500);
    }
  }

  async create(body: string): Promise<APIGatewayProxyResult> {
    try {
      const request: CreateInventoryRequest = JSON.parse(body);
      const item = await this.service.createItem(request);
      return this.success(item, 201);
    } catch (error) {
      return this.error('Failed to create inventory item', 500);
    }
  }

  async update(id: string, body: string): Promise<APIGatewayProxyResult> {
    try {
      const updates = JSON.parse(body);
      const request: UpdateInventoryRequest = { id, ...updates };
      const item = await this.service.updateItem(request);
      if (!item) {
        return this.error('Item not found', 404);
      }
      return this.success(item);
    } catch (error) {
      return this.error('Failed to update inventory item', 500);
    }
  }

  async delete(id: string): Promise<APIGatewayProxyResult> {
    try {
      await this.service.deleteItem(id);
      return this.success(null, 204);
    } catch (error) {
      return this.error('Failed to delete inventory item', 500);
    }
  }

  private success(data: any, statusCode: number = 200): APIGatewayProxyResult {
    return {
      statusCode,
      headers: this.getHeaders(),
      body: data ? JSON.stringify(data) : '',
    };
  }

  private error(message: string, statusCode: number): APIGatewayProxyResult {
    return {
      statusCode,
      headers: this.getHeaders(),
      body: JSON.stringify({ error: message }),
    };
  }

  private getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
  }
}
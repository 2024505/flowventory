import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand, PutCommand, ScanCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { InventoryItem } from '../types';

export class InventoryRepository {
  private docClient: DynamoDBDocumentClient;
  private tableName: string;

  constructor() {
    const isLocal = process.env.NODE_ENV !== 'production';
    const client = new DynamoDBClient({
      ...(isLocal && {
        endpoint: 'http://localhost:4566',
        region: 'us-east-1',
        credentials: {
          accessKeyId: 'test',
          secretAccessKey: 'test'
        }
      })
    });
    this.docClient = DynamoDBDocumentClient.from(client);
    this.tableName = process.env.INVENTORY_TABLE || 'flowventory-inventory';
  }

  async findAll(): Promise<InventoryItem[]> {
    const command = new ScanCommand({ TableName: this.tableName });
    const result = await this.docClient.send(command);
    return result.Items as InventoryItem[] || [];
  }

  async findById(id: string): Promise<InventoryItem | null> {
    const command = new GetCommand({
      TableName: this.tableName,
      Key: { id }
    });
    const result = await this.docClient.send(command);
    return result.Item as InventoryItem || null;
  }

  async save(item: InventoryItem): Promise<InventoryItem> {
    const command = new PutCommand({
      TableName: this.tableName,
      Item: item
    });
    await this.docClient.send(command);
    return item;
  }

  async update(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem | null> {
    const command = new UpdateCommand({
      TableName: this.tableName,
      Key: { id },
      UpdateExpression: 'SET ' + Object.keys(updates).map(key => `${key} = :${key}`).join(', '),
      ExpressionAttributeValues: Object.fromEntries(Object.entries(updates).map(([k, v]) => [`:${k}`, v])),
      ReturnValues: 'ALL_NEW'
    });
    const result = await this.docClient.send(command);
    return result.Attributes as InventoryItem || null;
  }

  async delete(id: string): Promise<void> {
    const command = new DeleteCommand({
      TableName: this.tableName,
      Key: { id }
    });
    await this.docClient.send(command);
  }
}
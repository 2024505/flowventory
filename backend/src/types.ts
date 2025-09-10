export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  location: string;
  lastUpdated: string;
}

export interface CreateInventoryRequest {
  name: string;
  category: string;
  quantity: number;
  price: number;
  location: string;
}

export interface UpdateInventoryRequest extends Partial<CreateInventoryRequest> {
  id: string;
}
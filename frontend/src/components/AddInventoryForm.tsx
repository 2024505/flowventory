import React, { useState } from 'react';
import { InventoryController } from '../controllers/InventoryController';
import { CreateInventoryRequest } from '../types';

interface Props {
  onItemAdded: () => void;
}

const AddInventoryForm: React.FC<Props> = ({ onItemAdded }) => {
  const [formData, setFormData] = useState<CreateInventoryRequest>({
    name: '',
    category: '',
    quantity: 0,
    price: 0,
    location: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controller = new InventoryController();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await controller.createItem(formData);
      setFormData({ name: '', category: '', quantity: 0, price: 0, location: '' });
      onItemAdded();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  return (
    <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h3>Add New Item</h3>
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '400px' }}>
        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '3px' }}
        />
        
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '3px' }}
        />
        
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
          min="0"
          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '3px' }}
        />
        
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '3px' }}
        />
        
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '3px' }}
        />
        
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Adding...' : 'Add Item'}
        </button>
      </form>
    </div>
  );
};

export default AddInventoryForm;
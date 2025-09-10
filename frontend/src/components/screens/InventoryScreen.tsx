import React, { useState, useEffect } from 'react';
import { InventoryController } from '../../controllers/InventoryController';
import { InventoryItem } from '../../types';

const InventoryScreen: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllItems, setShowAllItems] = useState(false);
  const [loading, setLoading] = useState(false);
  const controller = new InventoryController();

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await controller.loadItems();
      setItems(data);
    } catch (error) {
      console.error('Failed to load items:', error);
    } finally {
      setLoading(false);
    }
  };

  const getItemStatus = (quantity: number) => {
    if (quantity === 0) return { text: 'Out of Stock', color: '#e74c3c' };
    if (quantity < 10) return { text: 'Low Stock', color: '#f39c12' };
    return { text: 'In Stock', color: '#27ae60' };
  };

  const getInsights = () => {
    const totalItems = items.length;
    const lowStockItems = items.filter(item => item.quantity < 10).length;
    const outOfStockItems = items.filter(item => item.quantity === 0).length;
    const totalValue = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    return { totalItems, lowStockItems, outOfStockItems, totalValue };
  };

  const insights = getInsights();
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Welcome Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#2c3e50', margin: '0 0 0.5rem 0', fontSize: '2.5rem' }}>Welcome to Flowventory</h1>
        <p style={{ color: '#6c757d', fontSize: '1.1rem', margin: 0 }}>Your AI-powered inventory management dashboard</p>
      </div>

      {/* Insights Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '3px solid #3498db20',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📦</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3498db', marginBottom: '0.5rem' }}>
            {insights.totalItems}
          </div>
          <div style={{ color: '#6c757d' }}>Total Items</div>
        </div>

        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '3px solid #f39c1220',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⚠️</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f39c12', marginBottom: '0.5rem' }}>
            {insights.lowStockItems}
          </div>
          <div style={{ color: '#6c757d' }}>Low Stock Items</div>
        </div>

        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '3px solid #e74c3c20',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🚫</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c', marginBottom: '0.5rem' }}>
            {insights.outOfStockItems}
          </div>
          <div style={{ color: '#6c757d' }}>Out of Stock</div>
        </div>

        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '3px solid #27ae6020',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💰</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#27ae60', marginBottom: '0.5rem' }}>
            ${insights.totalValue.toLocaleString()}
          </div>
          <div style={{ color: '#6c757d' }}>Total Value</div>
        </div>
      </div>

      {/* Search Box */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Search inventory or ask a question..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '600px',
            padding: '1rem',
            fontSize: '1.1rem',
            border: '2px solid #ddd',
            borderRadius: '8px',
            outline: 'none',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        />
      </div>

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setShowAllItems(true)}
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            minWidth: '150px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          View All Items
        </button>
        <button
          style={{
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            minWidth: '150px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          Restock Suggestions
        </button>
        <button
          style={{
            backgroundColor: '#9b59b6',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            minWidth: '150px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          AI Analysis
        </button>
      </div>

      {/* Recent Activity & Items Table */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: showAllItems ? '1fr' : '2fr 1fr',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Items Table */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '1.5rem',
            borderBottom: '1px solid #dee2e6',
            backgroundColor: '#f8f9fa'
          }}>
            <h3 style={{ margin: 0, color: '#2c3e50' }}>
              {showAllItems ? 'All Inventory Items' : 'Recent Items'}
            </h3>
          </div>
          
          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>
                    Item Name
                  </th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>
                    Quantity
                  </th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {(showAllItems ? filteredItems : filteredItems.slice(0, 5)).map(item => {
                  const status = getItemStatus(item.quantity);
                  return (
                    <tr key={item.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td style={{ padding: '1rem' }}>{item.name}</td>
                      <td style={{ padding: '1rem' }}>{item.quantity}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          color: status.color,
                          fontWeight: '500',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: status.color + '20'
                        }}>
                          {status.text}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Quick Actions & Recent Activity */}
        {!showAllItems && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Quick Actions */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{ margin: '0 0 1rem 0', color: '#2c3e50' }}>Quick Actions</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <button style={{
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}>
                  📝 Add New Item
                </button>
                <button style={{
                  backgroundColor: '#f39c12',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}>
                  📊 Generate Report
                </button>
                <button style={{
                  backgroundColor: '#27ae60',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}>
                  🔄 Sync Data
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{ margin: '0 0 1rem 0', color: '#2c3e50' }}>Recent Activity</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '0.85rem' }}>
                  <span style={{ color: '#27ae60' }}>✓</span> Laptop Computer updated
                </div>
                <div style={{ padding: '0.5rem', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '0.85rem' }}>
                  <span style={{ color: '#f39c12' }}>⚠</span> Office Chair low stock
                </div>
                <div style={{ padding: '0.5rem', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '0.85rem' }}>
                  <span style={{ color: '#3498db' }}>ℹ</span> Workflow completed
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Chat Button */}
      <button
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#9b59b6',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          fontSize: '1.5rem',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          zIndex: 1000,
          transition: 'transform 0.2s ease'
        }}
        title="AI Assistant"
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        🤖
      </button>
    </div>
  );
};

export default InventoryScreen;
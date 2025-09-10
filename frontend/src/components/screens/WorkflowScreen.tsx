import React, { useState } from 'react';

interface Workflow {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'running';
  description: string;
}

const WorkflowScreen: React.FC = () => {
  const [workflows] = useState<Workflow[]>([
    {
      id: '1',
      name: 'Auto Restock Alert',
      status: 'active',
      description: 'Automatically alert when inventory is low'
    },
    {
      id: '2',
      name: 'Weekly Inventory Report',
      status: 'inactive',
      description: 'Generate weekly inventory summary'
    },
    {
      id: '3',
      name: 'Price Update Sync',
      status: 'running',
      description: 'Sync prices with external suppliers'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#27ae60';
      case 'inactive': return '#95a5a6';
      case 'running': return '#f39c12';
      default: return '#95a5a6';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'inactive': return 'Inactive';
      case 'running': return 'Running';
      default: return 'Unknown';
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Create New Workflow Button */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <button
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            padding: '1.5rem 3rem',
            borderRadius: '8px',
            fontSize: '1.2rem',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          Create New Workflow
        </button>
      </div>

      {/* Workflows Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        {workflows.map(workflow => (
          <div
            key={workflow.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '1.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: '1px solid #e9ecef'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1rem'
            }}>
              <h3 style={{ margin: 0, color: '#2c3e50' }}>{workflow.name}</h3>
              <span style={{
                backgroundColor: getStatusColor(workflow.status) + '20',
                color: getStatusColor(workflow.status),
                padding: '0.25rem 0.75rem',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '500'
              }}>
                {getStatusText(workflow.status)}
              </span>
            </div>
            
            <p style={{
              color: '#6c757d',
              marginBottom: '1.5rem',
              lineHeight: '1.5'
            }}>
              {workflow.description}
            </p>
            
            <button
              style={{
                backgroundColor: '#27ae60',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500',
                width: '100%'
              }}
            >
              Run Workflow
            </button>
          </div>
        ))}
      </div>

      {/* AI Suggestion Box */}
      <div style={{
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        padding: '2rem',
        textAlign: 'center',
        border: '2px dashed #dee2e6'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <span style={{ fontSize: '2rem' }}>🤖</span>
        </div>
        <input
          type="text"
          placeholder="Need help automating something?"
          style={{
            width: '100%',
            maxWidth: '500px',
            padding: '1rem',
            fontSize: '1rem',
            border: '1px solid #ddd',
            borderRadius: '6px',
            outline: 'none'
          }}
        />
        <div style={{
          marginTop: '1rem',
          color: '#6c757d',
          fontSize: '0.9rem'
        }}>
          Describe what you'd like to automate and I'll help you create a workflow
        </div>
      </div>
    </div>
  );
};

export default WorkflowScreen;
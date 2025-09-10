import React, { useState } from 'react';

const InsightsScreen: React.FC = () => {
  const [dragOver, setDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    console.log('Files dropped:', files);
    // Handle file upload logic here
  };

  const summaryCards = [
    {
      title: 'Low Stock Trends',
      value: '12 Items',
      trend: '+3 from last week',
      color: '#e74c3c',
      icon: '📉'
    },
    {
      title: 'Restock Forecast',
      value: '$2,450',
      trend: 'Next 30 days',
      color: '#f39c12',
      icon: '📊'
    },
    {
      title: 'Workflow Efficiency',
      value: '94%',
      trend: '+2% improvement',
      color: '#27ae60',
      icon: '⚡'
    }
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Summary Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        {summaryCards.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              border: `3px solid ${card.color}20`,
              textAlign: 'center'
            }}
          >
            <div style={{
              fontSize: '3rem',
              marginBottom: '1rem'
            }}>
              {card.icon}
            </div>
            
            <h3 style={{
              margin: '0 0 0.5rem 0',
              color: '#2c3e50',
              fontSize: '1.1rem'
            }}>
              {card.title}
            </h3>
            
            <div style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: card.color,
              marginBottom: '0.5rem'
            }}>
              {card.value}
            </div>
            
            <div style={{
              color: '#6c757d',
              fontSize: '0.9rem'
            }}>
              {card.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Document Upload Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          backgroundColor: dragOver ? '#e3f2fd' : '#f8f9fa',
          border: `3px dashed ${dragOver ? '#2196f3' : '#dee2e6'}`,
          borderRadius: '12px',
          padding: '3rem',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          cursor: 'pointer'
        }}
      >
        <div style={{
          fontSize: '4rem',
          marginBottom: '1rem',
          opacity: dragOver ? 1 : 0.7
        }}>
          📄
        </div>
        
        <h3 style={{
          margin: '0 0 1rem 0',
          color: '#2c3e50',
          fontSize: '1.5rem'
        }}>
          Drop a document to summarize
        </h3>
        
        <p style={{
          color: '#6c757d',
          fontSize: '1rem',
          margin: '0 0 1.5rem 0',
          lineHeight: '1.5'
        }}>
          Upload PDFs, Word documents, or text files for AI-powered analysis and summarization
        </p>
        
        <button
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          Choose Files
        </button>
        
        <div style={{
          marginTop: '1rem',
          color: '#95a5a6',
          fontSize: '0.85rem'
        }}>
          Supported formats: PDF, DOC, DOCX, TXT (Max 10MB)
        </div>
      </div>

      {/* Recent Analysis */}
      <div style={{ marginTop: '3rem' }}>
        <h3 style={{
          color: '#2c3e50',
          marginBottom: '1.5rem',
          fontSize: '1.3rem'
        }}>
          Recent Analysis
        </h3>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '1.5rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            color: '#6c757d',
            textAlign: 'center',
            padding: '2rem'
          }}>
            No documents analyzed yet. Upload a document to get started!
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsScreen;
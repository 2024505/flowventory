import React, { useState } from 'react';

const SettingsScreen: React.FC = () => {
  const [settings, setSettings] = useState({
    enableBedrock: true,
    enableRAG: false,
    bedrockModel: 'claude-3-sonnet',
    workflowSource: 'n8n-local'
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleDropdownChange = (key: keyof typeof settings, value: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const bedrockModels = [
    { value: 'claude-3-sonnet', label: 'Claude 3 Sonnet' },
    { value: 'claude-3-haiku', label: 'Claude 3 Haiku' },
    { value: 'titan-text-express', label: 'Amazon Titan Text Express' },
    { value: 'llama2-70b', label: 'Llama 2 70B' }
  ];

  const workflowSources = [
    { value: 'n8n-local', label: 'n8n (Local)' },
    { value: 'n8n-cloud', label: 'n8n (Cloud)' },
    { value: 'zapier', label: 'Zapier' },
    { value: 'custom', label: 'Custom API' }
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{
        color: '#2c3e50',
        marginBottom: '2rem',
        fontSize: '2rem',
        textAlign: 'center'
      }}>
        Settings
      </h2>

      {/* AI Configuration Section */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{
          color: '#2c3e50',
          marginBottom: '1.5rem',
          fontSize: '1.3rem',
          borderBottom: '2px solid #3498db',
          paddingBottom: '0.5rem'
        }}>
          AI Configuration
        </h3>

        {/* Enable Bedrock Toggle */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>
              Enable Amazon Bedrock
            </h4>
            <p style={{ margin: 0, color: '#6c757d', fontSize: '0.9rem' }}>
              Use Amazon Bedrock for AI-powered features and insights
            </p>
          </div>
          <label style={{
            position: 'relative',
            display: 'inline-block',
            width: '60px',
            height: '34px'
          }}>
            <input
              type="checkbox"
              checked={settings.enableBedrock}
              onChange={() => handleToggle('enableBedrock')}
              style={{ opacity: 0, width: 0, height: 0 }}
            />
            <span style={{
              position: 'absolute',
              cursor: 'pointer',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: settings.enableBedrock ? '#3498db' : '#ccc',
              borderRadius: '34px',
              transition: '0.4s'
            }}>
              <span style={{
                position: 'absolute',
                content: '',
                height: '26px',
                width: '26px',
                left: settings.enableBedrock ? '30px' : '4px',
                bottom: '4px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transition: '0.4s'
              }} />
            </span>
          </label>
        </div>

        {/* Enable RAG Toggle */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>
              Enable RAG (Retrieval-Augmented Generation)
            </h4>
            <p style={{ margin: 0, color: '#6c757d', fontSize: '0.9rem' }}>
              Enhance AI responses with contextual document retrieval
            </p>
          </div>
          <label style={{
            position: 'relative',
            display: 'inline-block',
            width: '60px',
            height: '34px'
          }}>
            <input
              type="checkbox"
              checked={settings.enableRAG}
              onChange={() => handleToggle('enableRAG')}
              style={{ opacity: 0, width: 0, height: 0 }}
            />
            <span style={{
              position: 'absolute',
              cursor: 'pointer',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: settings.enableRAG ? '#3498db' : '#ccc',
              borderRadius: '34px',
              transition: '0.4s'
            }}>
              <span style={{
                position: 'absolute',
                content: '',
                height: '26px',
                width: '26px',
                left: settings.enableRAG ? '30px' : '4px',
                bottom: '4px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transition: '0.4s'
              }} />
            </span>
          </label>
        </div>

        {/* Bedrock Model Selection */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            color: '#2c3e50',
            fontWeight: '500'
          }}>
            Select Bedrock Model
          </label>
          <select
            value={settings.bedrockModel}
            onChange={(e) => handleDropdownChange('bedrockModel', e.target.value)}
            disabled={!settings.enableBedrock}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '1rem',
              backgroundColor: settings.enableBedrock ? 'white' : '#f8f9fa',
              color: settings.enableBedrock ? '#2c3e50' : '#6c757d'
            }}
          >
            {bedrockModels.map(model => (
              <option key={model.value} value={model.value}>
                {model.label}
              </option>
            ))}
          </select>
        </div>

        {/* Workflow Source Selection */}
        <div>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            color: '#2c3e50',
            fontWeight: '500'
          }}>
            Choose Workflow Sources
          </label>
          <select
            value={settings.workflowSource}
            onChange={(e) => handleDropdownChange('workflowSource', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '1rem',
              backgroundColor: 'white',
              color: '#2c3e50'
            }}
          >
            {workflowSources.map(source => (
              <option key={source.value} value={source.value}>
                {source.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Save Button */}
      <div style={{ textAlign: 'center' }}>
        <button
          style={{
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '1rem 3rem',
            borderRadius: '8px',
            fontSize: '1.1rem',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsScreen;
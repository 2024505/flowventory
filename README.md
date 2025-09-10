# flowventory

A serverless, AI-powered assistant that helps teams in retail, logistics, manufacturing, or field services manage inventory, automate workflows, and generate actionable insights using natural language.

## Features

- **Natural Language Queries**: Ask questions about inventory, get insights, and automate workflows using conversational AI
- **AI-Powered Recommendations**: Automated restock suggestions and operational decision support
- **Document Summarization**: AI-driven analysis of documents and reports
- **Workflow Automation**: Integration with n8n for intelligent workflow orchestration
- **RAG-Enhanced Insights**: Retrieval-Augmented Generation for contextual, data-driven responses

## Architecture

This serverless application leverages:

- **Backend**: Node.js AWS Lambda functions
- **Frontend**: React.js SPA with AI integration
- **AI Engine**: Amazon Bedrock for generative AI capabilities
- **Workflow Engine**: n8n with AI agent nodes for intelligent automation
- **Data Storage**: DynamoDB for inventory data, user queries, and workflow logs
- **Vector Search**: OpenSearch Serverless for RAG document retrieval
- **Orchestration**: AWS Lambda for triggering workflows and handling service integration

## Getting Started

### Prerequisites
- Node.js (managed via NVM)
- npm

### Installation

```bash
# Install dependencies for both backend and frontend
npm run install:all

# Build both projects
npm run build:all
```

### Development

```bash
# Run backend locally
npm run dev:backend

# Run frontend locally
npm run dev:frontend
```

## Use Cases

- **Inventory Management**: Natural language queries for stock levels, product information, and inventory insights
- **Workflow Automation**: AI-powered automation of routine tasks and decision-making processes
- **Operational Intelligence**: Generate actionable insights from inventory data and operational metrics
- **Document Processing**: Summarize reports, analyze documents, and extract key information
- **Integration Hub**: Connect with internal tools and systems through intelligent workflow orchestration

## Technology Stack

- **Frontend**: React.js SPA with AI chat interface
- **Backend**: Node.js serverless functions (AWS Lambda)
- **AI/ML**: Amazon Bedrock for generative AI and natural language processing
- **Automation**: n8n workflow engine with AI agent integration
- **Database**: DynamoDB for structured data storage
- **Search**: OpenSearch Serverless for vector-based document retrieval
- **Architecture**: Retrieval-Augmented Generation (RAG) for enhanced AI responses

## Project Structure

```
flowventory/
├── backend/          # AWS Lambda functions
│   ├── src/         # Node.js/TypeScript source
│   ├── dist/        # Compiled output
│   └── package.json
├── frontend/         # React.js application
│   ├── src/         # React components and AI integration
│   ├── dist/        # Build output
│   └── package.json
└── package.json     # Root package with scripts
```
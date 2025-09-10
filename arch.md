# Smart Inventory & Workflow Assistant – Enhanced Architecture

```mermaid
graph TD
    UI[React.js SPA - User Interface]
    API[AWS Lambda - Node.js Backend]
    DB[DynamoDB - Inventory & Logs]
    VDB[OpenSearch Serverless - Vector DB]
    WF[n8n - Workflow Automation with AI Agent]
    AI[Amazon Bedrock - Generative AI]
    RAG[Retrieval-Augmented Generation]

    UI -->|User query| API
    API -->|Trigger workflow| WF
    WF -->|Fetch context| DB
    WF -->|Use RAG| RAG
    RAG -->|Vector search| VDB
    RAG -->|Structured data| DB
    RAG --> AI
    WF -->|Call AI| AI
    AI -->|Insights| WF
    WF -->|Actions & Logs| DB
    WF -->|Store embeddings| VDB
    WF -->|Response| API
    API -->|Return to UI| UI
```
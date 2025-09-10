#!/bin/bash

echo "Initializing LocalStack resources..."

# Create DynamoDB table
awslocal dynamodb create-table \
    --table-name flowventory-inventory \
    --attribute-definitions \
        AttributeName=id,AttributeType=S \
    --key-schema \
        AttributeName=id,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST \
    --region us-east-1

# Add sample data
awslocal dynamodb put-item \
    --table-name flowventory-inventory \
    --item '{
        "id": {"S": "1"},
        "name": {"S": "Laptop Computer"},
        "category": {"S": "Electronics"},
        "quantity": {"N": "15"},
        "price": {"N": "999.99"},
        "location": {"S": "Warehouse A"},
        "lastUpdated": {"S": "'$(date -u +"%Y-%m-%dT%H:%M:%S.%3NZ")'"}
    }' \
    --region us-east-1

awslocal dynamodb put-item \
    --table-name flowventory-inventory \
    --item '{
        "id": {"S": "2"},
        "name": {"S": "Office Chair"},
        "category": {"S": "Furniture"},
        "quantity": {"N": "25"},
        "price": {"N": "199.99"},
        "location": {"S": "Warehouse B"},
        "lastUpdated": {"S": "'$(date -u +"%Y-%m-%dT%H:%M:%S.%3NZ")'"}
    }' \
    --region us-east-1

echo "LocalStack initialization complete!"
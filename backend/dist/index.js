"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const InventoryController_1 = require("./controllers/InventoryController");
const inventoryController = new InventoryController_1.InventoryController();
const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
};
const handler = async (event) => {
    const { httpMethod, path, pathParameters, body } = event;
    try {
        // CORS preflight
        if (httpMethod === 'OPTIONS') {
            return { statusCode: 200, headers, body: '' };
        }
        // Health check
        if (httpMethod === 'GET' && path === '/health') {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({ message: 'Flowventory API is running' }),
            };
        }
        // Inventory endpoints
        if (path.startsWith('/inventory')) {
            if (httpMethod === 'GET' && path === '/inventory') {
                return inventoryController.getAll();
            }
            if (httpMethod === 'GET' && pathParameters?.id) {
                return inventoryController.getById(pathParameters.id);
            }
            if (httpMethod === 'POST' && path === '/inventory' && body) {
                return inventoryController.create(body);
            }
            if (httpMethod === 'PUT' && pathParameters?.id && body) {
                return inventoryController.update(pathParameters.id, body);
            }
            if (httpMethod === 'DELETE' && pathParameters?.id) {
                return inventoryController.delete(pathParameters.id);
            }
        }
        return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Not found' }),
        };
    }
    catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: 'Internal server error' }),
        };
    }
};
exports.handler = handler;

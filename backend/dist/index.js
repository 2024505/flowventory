"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const quotes_json_1 = __importDefault(require("./quotes.json"));
const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes_json_1.default.length);
    return quotes_json_1.default[randomIndex];
};
const handler = async (event) => {
    try {
        const randomQuote = getRandomQuote();
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            },
            body: JSON.stringify({
                message: randomQuote,
            }),
        };
    }
    catch (error) {
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                message: 'Error fetching quote',
            }),
        };
    }
};
exports.handler = handler;
module.exports = { handler };

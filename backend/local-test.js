const { handler } = require('./dist/index.js');

const testEvent = {
  httpMethod: 'GET',
  path: '/',
  queryStringParameters: null,
  headers: {
    'Accept': 'application/json'
  },
  body: null,
  isBase64Encoded: false
};

handler(testEvent)
  .then(result => {
    console.log('Lambda Response:');
    console.log(JSON.stringify(result, null, 2));
  })
  .catch(error => {
    console.error('Error:', error);
  });
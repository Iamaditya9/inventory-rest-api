const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const app = require('../src/server');

async function request(method, route, body) {
  const server = app.listen(0);
  const port = server.address().port;
  const response = await fetch(`http://127.0.0.1:${port}${route}`, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const data = await response.json();
  server.close();
  return { response, data };
}

test('health endpoint responds', async () => {
  const { response, data } = await request('GET', '/health');
  assert.equal(response.status, 200);
  assert.equal(data.status, 'ok');
});

test('item creation validates quantity', async () => {
  const { response } = await request('POST', '/api/items', { name: 'Keyboard', category: 'hardware', quantity: -1 });
  assert.equal(response.status, 400);
});

const file = path.join(__dirname, '..', 'inventory.json');
test.after(() => { if (fs.existsSync(file)) fs.unlinkSync(file); });

const express = require('express');
const { createItem, listItems, updateItem } = require('./store');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/items', (req, res) => {
  res.json(listItems({ category: req.query.category, lowStock: req.query.lowStock }));
});

app.post('/api/items', (req, res) => {
  const { name, category, quantity, reorderLevel } = req.body || {};
  if (!name || !category || quantity === undefined || Number(quantity) < 0) return res.status(400).json({ error: 'name, category and non-negative quantity are required' });
  const item = createItem({ name, category, quantity, reorderLevel });
  res.status(201).json(item);
});

app.patch('/api/items/:id', (req, res) => {
  const item = updateItem(Number(req.params.id), req.body || {});
  if (!item) return res.status(404).json({ error: 'item not found' });
  res.json(item);
});

module.exports = app;

if (require.main === module) app.listen(3000, () => console.log('Inventory API running on port 3000'));

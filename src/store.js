const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'inventory.json');

function readItems() {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeItems(items) {
  fs.writeFileSync(file, JSON.stringify(items, null, 2));
}

function nextId(items) {
  return items.length ? Math.max(...items.map(item => item.id)) + 1 : 1;
}

function createItem(data) {
  const items = readItems();
  const item = { id: nextId(items), name: data.name, category: data.category, quantity: Number(data.quantity), reorderLevel: Number(data.reorderLevel ?? 5) };
  items.push(item);
  writeItems(items);
  return item;
}

function listItems(filters = {}) {
  let items = readItems();
  if (filters.category) items = items.filter(item => item.category === filters.category);
  if (filters.lowStock === 'true') items = items.filter(item => item.quantity <= item.reorderLevel);
  return items;
}

function updateItem(id, data) {
  const items = readItems();
  const index = items.findIndex(item => item.id === id);
  if (index < 0) return null;
  items[index] = { ...items[index], ...data, quantity: data.quantity === undefined ? items[index].quantity : Number(data.quantity), reorderLevel: data.reorderLevel === undefined ? items[index].reorderLevel : Number(data.reorderLevel) };
  writeItems(items);
  return items[index];
}

module.exports = { readItems, createItem, listItems, updateItem };

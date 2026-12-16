'use strict';
// In-memory invoice store.
const invoices = [];
let nextId = 1;

function create({ customerId, lines }) {
  const total = lines.reduce((sum, l) => sum + l.qty * l.price, 0);
  const invoice = { id: nextId++, customerId, lines, total, createdAt: new Date().toISOString() };
  invoices.push(invoice);
  return invoice;
}

function get(id) { return invoices.find((i) => i.id === id) || null; }
function all() { return invoices.slice(); }

module.exports = { create, get, all };

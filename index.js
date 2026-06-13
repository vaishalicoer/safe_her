require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files (project root is parent of server folder)
app.use(express.static(path.join(__dirname, '..')));

const mongoUrl = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017';
const dbName = process.env.DB_NAME || 'safeher';

let db;

async function connect() {
  const client = new MongoClient(mongoUrl);
  await client.connect();
  db = client.db(dbName);
  console.log('Connected to MongoDB', mongoUrl, dbName);
}

connect().catch(err => {
  console.error('Failed to connect to MongoDB', err);
  process.exit(1);
});

// Contacts API
app.get('/api/contacts', async (req, res) => {
  const contacts = await db.collection('contacts').find().toArray();
  res.json(contacts);
});

app.post('/api/contacts', async (req, res) => {
  const { name, phone, email } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'name and phone required' });
  const result = await db.collection('contacts').insertOne({ name, phone, email });
  res.status(201).json({ id: result.insertedId });
});

app.delete('/api/contacts/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const result = await db.collection('contacts').deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'not found' });
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: 'invalid id' });
  }
});

// SOS endpoint (demo) — in production you'd integrate real messaging
app.post('/api/sos', async (req, res) => {
  const { message, lat, lng, contacts } = req.body;
  const sos = { message, lat, lng, contacts, createdAt: new Date() };
  await db.collection('sos').insertOne(sos);
  res.json({ success: true });
});

// Fallback to index.html for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));

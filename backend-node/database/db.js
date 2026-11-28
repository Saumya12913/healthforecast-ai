import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from '../config/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORE_DIR = path.resolve(__dirname, '../data');
const STORE_FILE = path.join(STORE_DIR, 'db_store.json');

class DocumentCollection {
  constructor(name) {
    this.name = name;
  }

  _getStore() {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      fs.writeFileSync(STORE_FILE, JSON.stringify({}, null, 2));
    }
    try {
      const data = fs.readFileSync(STORE_FILE, 'utf-8');
      return JSON.parse(data || '{}');
    } catch {
      return {};
    }
  }

  _saveStore(store) {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2));
  }

  _getItems() {
    const store = this._getStore();
    return store[this.name] || [];
  }

  _setItems(items) {
    const store = this._getStore();
    store[this.name] = items;
    this._saveStore(store);
  }

  async find(query = {}) {
    let items = this._getItems();
    return items.filter(item => {
      for (const [key, val] of Object.entries(query)) {
        if (val !== undefined && item[key] !== val) return false;
      }
      return true;
    });
  }

  async findOne(query = {}) {
    const items = await this.find(query);
    return items[0] || null;
  }

  async findById(id) {
    return this.findOne({ _id: String(id) });
  }

  async create(data) {
    const items = this._getItems();
    const doc = {
      _id: data._id || String(Date.now() + Math.floor(Math.random() * 100000)),
      ...data,
      createdAt: data.createdAt || new Date().toISOString()
    };
    items.push(doc);
    this._setItems(items);
    return doc;
  }

  async insertMany(arr) {
    const created = [];
    for (const item of arr) {
      created.push(await this.create(item));
    }
    return created;
  }

  async findByIdAndUpdate(id, update, options = { new: true }) {
    const items = this._getItems();
    const idx = items.findIndex(i => String(i._id) === String(id));
    if (idx === -1) return null;
    const current = items[idx];
    const updated = {
      ...current,
      ...(update.$set || update),
      updatedAt: new Date().toISOString()
    };
    items[idx] = updated;
    this._setItems(items);
    return updated;
  }

  async findByIdAndDelete(id) {
    const items = this._getItems();
    const idx = items.findIndex(i => String(i._id) === String(id));
    if (idx === -1) return null;
    const removed = items.splice(idx, 1)[0];
    this._setItems(items);
    return removed;
  }

  async countDocuments(query = {}) {
    const items = await this.find(query);
    return items.length;
  }

  async deleteMany(query = {}) {
    let items = this._getItems();
    const initialCount = items.length;
    items = items.filter(item => {
      for (const [key, val] of Object.entries(query)) {
        if (val !== undefined && item[key] === val) return false;
      }
      return true;
    });
    this._setItems(items);
    return { deletedCount: initialCount - items.length };
  }
}

let isMongoConnected = false;

export const connectDB = async () => {
  try {
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('MongoDB connection timeout')), 2500)
    );
    const connPromise = mongoose.connect(config.MONGODB_URI, {
      serverSelectionTimeoutMS: 2000,
    });
    await Promise.race([connPromise, timeout]);
    isMongoConnected = true;
    console.log(`[MongoDB] Connected successfully to ${config.MONGODB_URI}`);
  } catch (err) {
    isMongoConnected = false;
    console.log(`[Database Notice] Real MongoDB server not detected (${err.message}). Seamlessly activated persistent JSON-backed MongoDB document store.`);
  }
};

export const getModel = (name, mongooseModel) => {
  if (isMongoConnected && mongooseModel) {
    return mongooseModel;
  }
  return new DocumentCollection(name);
};

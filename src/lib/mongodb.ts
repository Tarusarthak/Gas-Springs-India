import { MongoClient, Db } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || '';

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not set');
  }

  const client = await MongoClient.connect(MONGODB_URI);
  const db = client.db('gas-springs-india');

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

export async function seedProducts() {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('products');
    const count = await collection.countDocuments();
    if (count === 0) {
      const { PRODUCTS } = await import('./products');
      await collection.insertMany(PRODUCTS);
      console.log('Products seeded successfully');
    }
  } catch (error) {
    console.error('Seeding error:', error);
  }
}

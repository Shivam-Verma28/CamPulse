import { MongoClient, Db, ObjectId } from 'mongodb';

let client: MongoClient | null = null;
let db: Db | null = null;

export async function connectToMongoDB(): Promise<Db> {
  if (db) {
    return db;
  }

  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/campulse';
  
  if (!client) {
    client = new MongoClient(mongoUri);
    await client.connect();
    console.log('Connected to MongoDB');
  }

  db = client.db();
  
  // Create indexes for performance
  await createIndexes(db);
  
  return db;
}

async function createIndexes(database: Db) {
  try {
    // Users collection indexes
    await database.collection('users').createIndex({ email: 1 }, { unique: true });
    await database.collection('users').createIndex({ rollNumber: 1 }, { unique: true, sparse: true });
    await database.collection('users').createIndex({ role: 1 });
    
    // Clubs collection indexes
    await database.collection('clubs').createIndex({ isActive: 1 });
    await database.collection('clubs').createIndex({ category: 1 });
    await database.collection('clubs').createIndex({ name: "text", description: "text" });
    
    // Events collection indexes
    await database.collection('events').createIndex({ clubId: 1 });
    await database.collection('events').createIndex({ isActive: 1 });
    await database.collection('events').createIndex({ date: 1 });
    
    // User club memberships indexes
    await database.collection('userClubMemberships').createIndex({ userId: 1 });
    await database.collection('userClubMemberships').createIndex({ clubId: 1 });
    await database.collection('userClubMemberships').createIndex({ userId: 1, clubId: 1 }, { unique: true });
    
    // User event registrations indexes
    await database.collection('userEventRegistrations').createIndex({ userId: 1 });
    await database.collection('userEventRegistrations').createIndex({ eventId: 1 });
    await database.collection('userEventRegistrations').createIndex({ userId: 1, eventId: 1 }, { unique: true });
    
    // Club join requests indexes
    await database.collection('clubJoinRequests').createIndex({ userId: 1 });
    await database.collection('clubJoinRequests').createIndex({ clubId: 1 });
    await database.collection('clubJoinRequests').createIndex({ status: 1 });
    
    console.log('MongoDB indexes created successfully');
  } catch (error) {
    console.error('Error creating indexes:', error);
  }
}

export async function closeMongoConnection() {
  if (client) {
    await client.close();
    client = null;
    db = null;
    console.log('MongoDB connection closed');
  }
}

// Utility functions for ObjectId conversion
export function toObjectId(id: string): ObjectId {
  return new ObjectId(id);
}

export function toString(objectId: ObjectId): string {
  return objectId.toString();
}

export function isValidObjectId(id: string): boolean {
  return ObjectId.isValid(id);
}

// Handle graceful shutdown
process.on('SIGINT', closeMongoConnection);
process.on('SIGTERM', closeMongoConnection);
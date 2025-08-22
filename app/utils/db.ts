// const password="8UfoOpjlPjvffTOk"
// const username = "imansamantacode"
// const uri = "mongodb+srv://imansamantacode:8UfoOpjlPjvffTOk@cluster0.tzcske6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// db.ts

import { MongoClient, ServerApiVersion,Db } from 'mongodb';

const uri = "mongodb+srv://imansamantacode:8UfoOpjlPjvffTOk@cluster0.tzcske6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const run = async (): Promise<Db> => {
  try {
    await client.connect();
    const db = client.db("ecommerce_fullstack");
    return db;
  } catch (err) {
    console.error("Failed to connect:", err);
    throw new Error("Database connection failed"); // ✅ guarantees a return or throws
  }
};

export default run;

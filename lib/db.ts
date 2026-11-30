import "server-only";
import mongoose from "mongoose";
import { dbEnv } from "./env";

/**
 * Cached MongoDB connection. In development and on serverless hosts the module
 * may be evaluated many times, so the connection promise is kept on globalThis.
 */
type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

const globalForMongoose = globalThis as unknown as { __icsMongoose?: Cache };
const cache: Cache = globalForMongoose.__icsMongoose ?? { conn: null, promise: null };
globalForMongoose.__icsMongoose = cache;

// Defence against MongoDB operator injection: any "$"-prefixed keys inside
// query filters are wrapped in $eq so user input can never become an operator.
mongoose.set("sanitizeFilter", true);
mongoose.set("strictQuery", true);

/**
 * Marks an operator object written by OUR code (e.g. { $lte: new Date() }) as
 * trusted, so sanitizeFilter leaves it alone. Never wrap user input with this.
 */
export function op<T extends object>(operators: T): T {
  return mongoose.trusted(operators) as T;
}

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    const { MONGODB_URI } = dbEnv();
    cache.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 8000,
        autoIndex: process.env.NODE_ENV !== "production",
      })
      .catch((err) => {
        cache.promise = null;
        throw err;
      });
  }
  cache.conn = await cache.promise;
  return cache.conn;
}

/**
 * Shared helper for command-line scripts. Scripts run outside Next.js, so they
 * load the same settings files Next.js uses: `.env.local` first, then `.env`
 * (a value already set wins, so `.env.local` and real environment variables
 * take priority, exactly like Next.js).
 */
import { existsSync } from "node:fs";
import mongoose from "mongoose";

for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file);
}

export async function connectForScript(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri || !/^mongodb(\+srv)?:\/\//.test(uri)) {
    console.error("MONGODB_URI is missing. Add it to .env.local or .env (see .env.example).");
    process.exit(1);
  }
  mongoose.set("strictQuery", true);
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
}

export async function disconnect() {
  await mongoose.disconnect();
}

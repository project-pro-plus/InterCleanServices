/**
 * Creates / updates all MongoDB indexes (including TTL indexes that clean up
 * old rate-limit and login-attempt records). Run once after setting up the
 * database, and again after changing indexes in /models.
 *
 *   npm run db:indexes
 */
import { connectForScript, disconnect } from "./_db";
import { Post } from "../models/Post";
import { AdminAccount } from "../models/AdminAccount";
import { LoginAttempt } from "../models/LoginAttempt";
import { RateLimit } from "../models/RateLimit";

async function main() {
  await connectForScript();
  for (const model of [Post, AdminAccount, LoginAttempt, RateLimit]) {
    await model.syncIndexes();
    const indexes = await model.listIndexes();
    console.log(`  ✓ ${model.modelName}: ${indexes.map((i) => i.name).join(", ")}`);
  }
  await disconnect();
}

main().catch(async (err) => {
  console.error("Index sync failed:", err instanceof Error ? err.message : err);
  await disconnect();
  process.exit(1);
});

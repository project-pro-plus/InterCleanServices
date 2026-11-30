/**
 * Resets the admin login back to ADMIN_PASSWORD from the environment.
 * - removes the stored bcrypt hash (so ADMIN_PASSWORD works again)
 * - removes any temporary password
 * - signs out every session
 * - clears login lock-outs
 *
 *   npm run admin:reset-password
 *
 * On a server, set the same environment variables and run:
 *   npx tsx scripts/reset-admin-password.ts
 */
import { connectForScript, disconnect } from "./_db";
import { AdminAccount } from "../models/AdminAccount";
import { LoginAttempt } from "../models/LoginAttempt";

async function main() {
  if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 8) {
    console.error("ADMIN_PASSWORD is missing or shorter than 8 characters. Set it in .env.local first.");
    process.exit(1);
  }
  await connectForScript();
  await AdminAccount.findOneAndUpdate(
    { key: "admin" },
    {
      $set: { passwordHash: null, passwordChangedAt: null, tempPasswordHash: null, tempPasswordExpiresAt: null },
      $inc: { sessionVersion: 1 },
      $setOnInsert: { key: "admin" },
    },
    { upsert: true },
  );
  const { deletedCount } = await LoginAttempt.deleteMany({});
  console.log("Admin password reset. You can now sign in with ADMIN_PASSWORD from your environment.");
  console.log(`All sessions were signed out. ${deletedCount} lock-out record(s) cleared.`);
  await disconnect();
}

main().catch(async (err) => {
  console.error("Reset failed:", err instanceof Error ? err.message : err);
  await disconnect();
  process.exit(1);
});

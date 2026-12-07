import { describeError } from "../server/services/errors.mjs";
try {
  const { setupDatabases } = await import("../server/db/seed.mjs");
  console.log(await setupDatabases());
} catch (e) {
  console.error("DB 준비 실패:", describeError(e));
  process.exitCode = 1;
}

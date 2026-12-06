import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";

describe("Administrator credentials", () => {
  test("migrations cannot seed or overwrite passwords", () => {
    const directory = new URL("../../supabase/migrations/", import.meta.url);
    const migrations = readdirSync(directory).filter((name) => name.endsWith(".sql"));
    expect(migrations.length).toBeGreaterThan(0);
    for (const name of migrations) {
      const sql = readFileSync(new URL(name, directory), "utf8");
      expect(sql).not.toMatch(/\bencrypted_password\b/i);
      expect(sql).not.toMatch(/\bcrypt\s*\(\s*'/i);
    }
  });
});
import { describe, expect, test } from "bun:test";
import { validateNewPassword } from "./password-rules";

describe("validateNewPassword", () => {
  test("rejects passwords shorter than 10 characters", () => {
    expect(validateNewPassword("short1234", "short1234")).not.toBeNull();
  });
  test("rejects mismatched confirmation", () => {
    expect(validateNewPassword("longenough1", "longenough2")).not.toBeNull();
  });
  test("accepts a matching password of 10+ characters", () => {
    expect(validateNewPassword("longenough1", "longenough1")).toBeNull();
  });
});

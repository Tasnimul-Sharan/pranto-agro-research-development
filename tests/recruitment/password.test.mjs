import test from "node:test";
import assert from "node:assert/strict";
import { changePassword } from "../../lib/recruitment/password.mjs";
import { hashPassword, verifyPassword } from "../../lib/recruitment/auth.mjs";

test("password change validates confirmation and submits to the password endpoint", async () => {
  const values = { currentPassword: "old-password-123", newPassword: "new-password-123", confirmPassword: "new-password-123" };
  const calls = [];
  const request = async (url, options) => {
    calls.push({ url, method: options.method, body: JSON.parse(options.body) });
    return { ok: true };
  };
  await assert.rejects(changePassword(request, { ...values, confirmPassword: "mismatch" }), /do not match/);
  await assert.rejects(changePassword(request, { ...values, newPassword: "short" }), /12 characters/);
  await assert.rejects(changePassword(request, { ...values, newPassword: values.currentPassword, confirmPassword: values.currentPassword }), /different/);
  assert.equal(calls.length, 0);
  await changePassword(request, values);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "/api/admin/password");
  assert.equal(calls[0].method, "POST");
  assert.deepEqual(calls[0].body, values);
});

test("scrypt password hashing verifies matching passwords and rejects wrong or malformed hashes", async () => {
  const hash1 = await hashPassword("correct-horse-battery");
  const hash2 = await hashPassword("correct-horse-battery");
  assert.notEqual(hash1, hash2, "Each password hash must use a unique random salt");
  assert.equal(await verifyPassword("correct-horse-battery", hash1), true);
  assert.equal(await verifyPassword("wrong-password", hash1), false);
  assert.equal(await verifyPassword("correct-horse-battery", "invalid-format"), false);
  assert.equal(await verifyPassword("", hash1), false);
});

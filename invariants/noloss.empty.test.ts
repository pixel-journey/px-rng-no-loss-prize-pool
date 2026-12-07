import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { deposit, emptyPool, isEmptyPool } from "./noloss.ts";

describe("isEmptyPool", () => {
  it("is true on empty and false after deposit", () => {
    const empty = emptyPool();
    assert.equal(isEmptyPool(empty), true);
    const next = deposit(empty, "alice", 100n);
    assert.equal(isEmptyPool(next), false);
  });
});

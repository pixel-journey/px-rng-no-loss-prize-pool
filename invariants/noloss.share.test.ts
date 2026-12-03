import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { deposit, emptyPool, depositorCount, principalShareBps } from "./noloss.ts";

describe("principalShareBps", () => {
  it("25 of 100 is 2500 bps and depositorCount is 2", () => {
    let pool = deposit(emptyPool(), "alice", 25n);
    pool = deposit(pool, "bob", 75n);
    assert.equal(depositorCount(pool), 2);
    assert.equal(principalShareBps(pool, "alice"), 2500n);
    assert.equal(principalShareBps(pool, "bob"), 7500n);
    assert.equal(principalShareBps(pool, "carol"), 0n);
  });
});

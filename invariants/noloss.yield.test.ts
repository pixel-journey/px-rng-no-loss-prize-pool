import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { creditYield, deposit, emptyPool, hasYield } from "./noloss.ts";

describe("hasYield", () => {
  it("is false until treasury credits, then true", () => {
    let pool = emptyPool();
    pool = deposit(pool, "alice", 100n);
    assert.equal(hasYield(pool), false);
    pool = creditYield(pool, 10n, "treasury", "treasury");
    assert.equal(hasYield(pool), true);
  });
});

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  awardYield,
  canAward,
  creditYield,
  deposit,
  emptyPool,
  isRoundAwarded,
} from "./noloss.ts";

const ENTROPY =
  "0000000000000000000000000000000000000000000000000000000000000000";

describe("isRoundAwarded", () => {
  it("is false while a pot is open and false after round increments", () => {
    let pool = emptyPool();
    pool = deposit(pool, "alice", 100n);
    pool = creditYield(pool, 50n, "treasury", "treasury");
    assert.equal(canAward(pool), true);
    assert.equal(isRoundAwarded(pool), false);
    const award = awardYield(pool, ENTROPY);
    // award increments round, so current round is not the awarded one
    assert.equal(isRoundAwarded(award.pool), false);
    assert.equal(award.pool.awardedRound, 1);
    assert.equal(award.pool.round, 2);
  });
});

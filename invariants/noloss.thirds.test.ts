import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { deposit, emptyPool, principalShareBps, winnerIndex } from "./noloss.ts";

function entropy(head: string): string {
  return head.padStart(16, "0") + "0".repeat(48);
}

describe("thirds do not sum to 10000, and entropy 3 wraps", () => {
  it("pays 3333 and 6666 bps and maps 0 and 3 to the same seat", () => {
    let pool = deposit(emptyPool(), "alice", 1n);
    pool = deposit(pool, "bob", 2n);
    assert.equal(principalShareBps(pool, "alice"), 3333n);
    assert.equal(principalShareBps(pool, "bob"), 6666n);
    assert.equal(3333n + 6666n, 9999n);
    assert.equal(winnerIndex(3, entropy("0")), 0);
    assert.equal(winnerIndex(3, entropy("3")), 0);
    assert.equal(winnerIndex(3, entropy("1")), 1);
    assert.equal(winnerIndex(3, entropy("2")), 2);
  });
});

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  creditYield,
  emptyPool,
  hasYield,
  isEmptyYield,
} from "./noloss.ts";

describe("isEmptyYield", () => {
  it("is true on emptyPool and false after creditYield", () => {
    const pool = emptyPool();
    assert.equal(isEmptyYield(pool), true);
    assert.equal(hasYield(pool), false);
    const funded = creditYield(pool, 500n, "treasury", "treasury");
    assert.equal(isEmptyYield(funded), false);
    assert.equal(hasYield(funded), true);
  });
});

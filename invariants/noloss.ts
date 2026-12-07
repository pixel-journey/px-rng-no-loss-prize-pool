/** True when the yield pot holds a positive balance. */
export function hasYield(pool: Pool): boolean {
  return pool.yieldPot > 0n;
}

/** True when no depositors hold principal. */
export function isEmptyPool(pool: Pool): boolean {
  return pool.deposits.length === 0;
}

/** True when awardYield would not fail for lack of depositors, pot, or a repeated round. Entropy is still required. */
export function canAward(pool: Pool): boolean {
  return pool.deposits.length > 0 && pool.yieldPot > 0n && pool.awardedRound !== pool.round;
}

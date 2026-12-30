# One third plus two thirds is 9999 bps. Entropy 3 wraps.

A principal of `1` next to a principal of `2` is not `3333` and `6667`.

| Owner | Principal | Basis points |
| --- | --- | --- |
| alice | `1` | `3333` |
| bob | `2` | `6666` |

The sum is `9999`, not `10000`. The missing point is the floor.

With three depositors, the index is the first 16 hex digits modulo `3`. Entropy `0` and entropy `3` both select index `0`. Entropy `1` selects `1`. Entropy `2` selects `2`.

This file does not move the yield pot.

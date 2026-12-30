# Build on MOPSY

Everything about a MOPSY launch is on chain and readable without an API key. Pick the tool that fits:

| You want to | Use |
|---|---|
| Read launches, quote, build launch and trade transactions in TypeScript | [mopsy-sdk](https://github.com/mopsyfamily/mopsy-xlayer-sdk) |
| Keep a queryable history of launches, trades, graduations and locks | [mopsy-indexer](https://github.com/mopsyfamily/mopsy-xlayer-indexer) |
| ABIs, addresses and event topics for any language | [mopsy-integrations](https://github.com/mopsyfamily/mopsy-xlayer-integrations) |
| Integration guides for trackers, aggregators, bots and wallets | [mopsy-integrations/guides](https://github.com/mopsyfamily/mopsy-xlayer-integrations/tree/main/guides) |

## Five calls to know

| Question | Call |
|---|---|
| Is this token a MOPSY launch? | `FairLaunchFactory.launchIdOf(token)`: 0 if not, otherwise id + 1 |
| What are its terms? | `FairLaunchFactory.getLaunch(id)`: mode, fee tiers and split, creator, pool id, creator buy, lock |
| Where does it trade, and how far along is it? | `BondingCurve.saleOf(token)`: state 1 curve, 2 graduation pending, 3 graduated; progress `(t0 − t) / (t0 − tGrad)` |
| What would a trade return? | `BondingCurve.quoteBuy` / `quoteSell` on the curve; Uniswap's V4Quoter for the pool |
| What can this wallet unlock? | `VestingVault.releasable(id)` for each of its `ScheduleCreated` events |
| Standalone locks? | `TokenLocker.locksOfBeneficiary(wallet)` or `locksOfToken(token)`, `getLock(id)`, and `claimable()` on each lock |

## A first script

```ts
import { createPublicClient, http, parseEther } from "viem";
import { xlayer, listLaunches, quoteBuy } from "mopsy-sdk";

const client = createPublicClient({ chain: xlayer, transport: http() });
for (const launch of await listLaunches(client)) {
  const q = await quoteBuy(client, launch, parseEther("0.1"));
  console.log(launch.symbol, launch.mode, `0.1 OKB buys ${q.amountOut} wei of tokens on the ${q.venue}`);
}
```

Install the SDK with `npm install viem github:mopsyfamily/mopsy-xlayer-sdk`. MOPSY is not deployed on X Layer mainnet yet: until it
is, call the SDK's `configure()` with the addresses of your own fork first.

## See also

- [Contract architecture](architecture.md), [Addresses](addresses.md)

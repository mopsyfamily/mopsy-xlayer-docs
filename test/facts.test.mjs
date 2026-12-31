// Read-only: every protocol figure the docs state is read from the contracts. If a value differs on chain, or a page
// stopped saying it, this fails. Plain JSON-RPC, no dependencies. Reads the contracts on the addresses
// page; MOPSY_DEPLOYMENT names a JSON file with factory, hook, bondingCurve, socialFeeVault and mopsyToken instead, and
// XLAYER_RPC_URL its node (a local fork).
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const RPC = process.env.XLAYER_RPC_URL ?? "https://rpc.xlayer.tech";
const root = join(import.meta.dirname, "..");
const files = (dir) => readdirSync(dir).flatMap((f) => (f === "node_modules" || f.startsWith(".") ? [] : statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : f.endsWith(".md") ? [join(dir, f)] : []));
const all = files(root).map((f) => readFileSync(f, "utf8")).join("\n").replace(/\s+/g, " "); // line wraps don't count
const addressesPage = readFileSync(join(root, "docs/developers/addresses.md"), "utf8");

let id = 0;
async function rpc(method, params) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }) });
    const body = await res.json().catch(() => ({}));
    if (body.result !== undefined) return body.result;
    if (attempt === 4) throw new Error(`${method}: ${JSON.stringify(body.error ?? res.status)}`);
    await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
  }
}
const call = async (to, selector, arg = "") => BigInt(await rpc("eth_call", [{ to, data: selector + arg }, "latest"]));
const addressOf = (name) => {
  const m = new RegExp(`\\| ${name}[^|]*\\| \\[?\`(0x[0-9a-fA-F]{40})\``).exec(addressesPage);
  assert.ok(m, `${name} on the addresses page`);
  return m[1];
};

const path = process.env.MOPSY_DEPLOYMENT;
const d = path
  ? JSON.parse(readFileSync(path, "utf8"))
  : { factory: addressOf("FairLaunchFactory"), hook: addressOf("FairLaunchHook"), bondingCurve: addressOf("BondingCurve"), socialFeeVault: addressOf("SocialFeeVault") };
const { factory, hook, bondingCurve: curve, socialFeeVault: social } = d;
// REWARD_DURATION lives in each launch token: read it from the first launch, once there is one.
const token = d.mopsyToken ?? (await firstToken());

async function firstToken() {
  if ((await call(factory, "0x27cca59f")) === 0n) return undefined; // launchCount()
  const launch = await rpc("eth_call", [{ to: factory, data: "0x5930d3ce" + "0".repeat(64) }, "latest"]); // getLaunch(0): token first
  return `0x${launch.slice(26, 66)}`;
}

// [contract, selector, signature, value on chain, a phrase the docs must contain]
const facts = [
  [factory, "0x975c7745", "MAX_INITIAL_BUY_BPS()", 1000n, "10% of supply"],
  [factory, "0xf8764cec", "MIN_LOCK()", 86_400n, "1 day to 4 years"],
  [factory, "0x65a5d5f0", "MAX_LOCK()", 1_460n * 86_400n, "1,460 days"],
  [factory, "0x8d427e25", "BONDING_SUPPLY()", 10n ** 27n, "1,000,000,000 tokens"],
  [factory, "0x8bd1e434", "REF_MAX_AGE()", 7n * 86_400n, "more than 7 days old"],
  [factory, "0xae5c4eec", "REF_COOLDOWN()", 86_400n, "at least 24 hours between updates"],
  [factory, "0xa193cc11", "MIN_REF_START_MCAP()", 10n ** 16n, "0.01 to 1,000,000 WOKB"],
  [factory, "0xeeb1af99", "MAX_REF_START_MCAP()", 10n ** 24n, "0.01 to 1,000,000 WOKB"],
  [factory, "0x35917c64", "MIN_SUPPLY()", 10n ** 18n, "1 to 10^15 tokens"],
  [factory, "0x32cb6b0c", "MAX_SUPPLY()", 10n ** 33n, "1 to 10^15 tokens"],
  [factory, "0x5e3f2727", "LP_FEE()", 10_000n, "fee 10000"],
  [factory, "0x46ca626b", "TICK_SPACING()", 200n, "tickSpacing 200"],
  [hook, "0xbe378228", "PROTOCOL_FEE_BPS()", 40n, "0.4% of the trade"],
  [hook, "0xd55be8c6", "MAX_FEE_BPS()", 500n, "1%, 2%, 3% or 5%"],
  [curve, "0x0200737f", "GRADUATION_GAS()", 1_500_000n, "1,500,000 gas"],
  [token, "0x5ade228a", "REWARD_DURATION()", 3_600n, "over the next hour"],
  [social, "0xa53e5412", "WINDOW()", 86_400n, "In any rolling 24 hours"],
  [social, "0x2ad65f52", "WINDOW_BPS()", 2_000n, "at most 20% of what the vault owes"],
  [social, "0xd717f374", "WINDOW_FLOOR()", 75n * 10n ** 17n, "or 7.5 WOKB"],
  [social, "0x386820cb", "ATTESTER_DELAY()", 172_800n, "48 hours after the Owner Safe proposes it"],
];

test("chain id 196", async () => assert.equal(BigInt(await rpc("eth_chainId", [])), 196n));

for (const [to, selector, sig, want, phrase] of facts)
  test(`${sig} = ${want}, as the docs say ("${phrase}")`, { skip: !to && "no launch yet" }, async () => {
    assert.equal(await call(to, selector), want);
    assert.ok(all.includes(phrase), `the docs no longer say "${phrase}"`);
  });

test("WOKB is an accepted quote asset", async () => {
  assert.equal(await call(factory, "0x27721842", addressOf("WOKB").slice(2).toLowerCase().padStart(64, "0")), 1n);
});

test("the factory is wired to the contracts on the addresses page", { skip: Boolean(path) && "another deployment" }, async () => {
  for (const [selector, name] of [["0x7f5a7c7b", "FairLaunchHook"], ["0x98457559", "BondingCurve"], ["0xd7b96d4e", "ProtocolLPLocker"], ["0xfbfa77cf", "VestingVault"], ["0x31d10eec", "SocialFeeVault"], ["0x8da5cb5b", "Owner Safe"]])
    assert.equal(await call(factory, selector), BigInt(addressOf(name)), name);
});

test("every address on the page has code", async () => {
  for (const name of ["FairLaunchFactory", "ProtocolFeeVault", "TokenLocker", "TokenLock implementation", "Treasury Safe", "LP fee Safe", "WOKB", "PoolManager", "PositionManager", "StateView", "V4Quoter", "Universal Router 2.1.2", "Permit2"])
    assert.notEqual(await rpc("eth_getCode", [addressOf(name.replace(/[.]/g, "\\.")), "latest"]), "0x", name);
});

# Addresses

X Layer mainnet, chain id 196. RPC `https://rpc.xlayer.tech`, explorer https://www.oklink.com/xlayer.
CI checks every address on this page against the chain.

## MOPSY V2

Live since 2026-12-31.

| Contract | Address | Deploy block |
|---|---|---|
| FairLaunchFactory | [`0xCb578a03efE1375479D75373a4fd9637dBaBb50B`](https://www.oklink.com/xlayer/address/0xCb578a03efE1375479D75373a4fd9637dBaBb50B) | 79938944 |
| BondingCurve | [`0x761e4AE29C894BEfa367026C733e9e91B3EEcdcB`](https://www.oklink.com/xlayer/address/0x761e4AE29C894BEfa367026C733e9e91B3EEcdcB) | 79938944 |
| FairLaunchHook | [`0x3241C0f699de31C4d1537bc9D1d2B57e1b5de0Cc`](https://www.oklink.com/xlayer/address/0x3241C0f699de31C4d1537bc9D1d2B57e1b5de0Cc) | 79938941 |
| ProtocolLPLocker | [`0xFA58b110363fAE2fc6632c97C2d5878d97BC8d62`](https://www.oklink.com/xlayer/address/0xFA58b110363fAE2fc6632c97C2d5878d97BC8d62) | 79938944 |
| VestingVault | [`0x47Be29D80b28D451cb6ACe3828DF4dB94e9245F6`](https://www.oklink.com/xlayer/address/0x47Be29D80b28D451cb6ACe3828DF4dB94e9245F6) | 79938944 |
| SocialFeeVault | [`0x3A6d7F123B7170Aaf8F716d71D733c821fbA9Ef7`](https://www.oklink.com/xlayer/address/0x3A6d7F123B7170Aaf8F716d71D733c821fbA9Ef7) | 79938936 |
| ProtocolFeeVault | [`0x814E8170dADE0C76a9D47a31EFFe47687Dc5cE6a`](https://www.oklink.com/xlayer/address/0x814E8170dADE0C76a9D47a31EFFe47687Dc5cE6a) | 79938932 |
| TokenLocker | [`0x0553779B1A993e20b81d8B1a3360d84D305Ce41F`](https://www.oklink.com/xlayer/address/0x0553779B1A993e20b81d8B1a3360d84D305Ce41F) | 79939088 |
| TokenLock implementation | [`0x52E181b71031eAdB6EB94B0c715b5106Ef4df6F8`](https://www.oklink.com/xlayer/address/0x52E181b71031eAdB6EB94B0c715b5106Ef4df6F8) | 79939088 |

Each launch adds one LaunchToken, found in the factory's `Launched` events, and each standalone lock one TokenLock clone, found
in the TokenLocker's `LockCreated` events. The sources aren't verified on the explorer yet; the
[deployment records](https://github.com/mopsyfamily/mopsy-xlayer/tree/main/deployments) hold each contract's code hash.

## Roles

| Role | Address |
|---|---|
| Owner Safe | [`0x0DD67ED8b8587354B84062f7FeE2280605c0630B`](https://www.oklink.com/xlayer/address/0x0DD67ED8b8587354B84062f7FeE2280605c0630B) |
| Treasury Safe, also the guardian | [`0xa7Efe2A8CFB9302c8eC7c01F62E44B47e12a7CEc`](https://www.oklink.com/xlayer/address/0xa7Efe2A8CFB9302c8eC7c01F62E44B47e12a7CEc) |
| LP fee Safe | [`0x5E7612eCc24Aca2eefB032A30Ed99dead653Dfcd`](https://www.oklink.com/xlayer/address/0x5E7612eCc24Aca2eefB032A30Ed99dead653Dfcd) |
| LP fee collector | [`0x90ffde0cBE9Fca343a72BF6756F352A7497684b8`](https://www.oklink.com/xlayer/address/0x90ffde0cBE9Fca343a72BF6756F352A7497684b8) |

What each can and can't do: [contract architecture](architecture.md#who-can-do-what).

## MOPSY token

There is no official MOPSY token on X Layer yet. Its address will be published in these repositories and on mopsy.family first; treat any other token using the name as unofficial.

## MOPSY V3

Not deployed. [MOPSY pairs](../concepts/mopsy-pairs.md) come after V2 and the MOPSY token.

## Quote asset and Uniswap v4

| | Address |
|---|---|
| WOKB | [`0xe538905cf8410324e03A5A23C1c177a474D59b2b`](https://www.oklink.com/xlayer/address/0xe538905cf8410324e03A5A23C1c177a474D59b2b) |
| PoolManager | [`0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32`](https://www.oklink.com/xlayer/address/0x360E68faCcca8cA495c1B759Fd9EEe466db9FB32) |
| PositionManager | [`0xcF1EAFC6928dC385A342E7C6491d371d2871458b`](https://www.oklink.com/xlayer/address/0xcF1EAFC6928dC385A342E7C6491d371d2871458b) |
| StateView | [`0x76Fd297e2D437cd7f76d50F01AfE6160f86e9990`](https://www.oklink.com/xlayer/address/0x76Fd297e2D437cd7f76d50F01AfE6160f86e9990) |
| V4Quoter | [`0x8928074CA1b241D8Ec02815881c1Af11E8bC5219`](https://www.oklink.com/xlayer/address/0x8928074CA1b241D8Ec02815881c1Af11E8bC5219) |
| Universal Router 2.1.2 | [`0x1cd182C94fcF42277B80DBB9060F88024809E61E`](https://www.oklink.com/xlayer/address/0x1cd182C94fcF42277B80DBB9060F88024809E61E) |
| Permit2 | [`0x000000000022D473030F116dDEE9F6B43aC78BA3`](https://www.oklink.com/xlayer/address/0x000000000022D473030F116dDEE9F6B43aC78BA3) |

ABIs, every event topic and a machine-readable copy of this page are in
[mopsy-xlayer-integrations](https://github.com/mopsyfamily/mopsy-xlayer-integrations).

# Tactord SDK

<p><img src="https://raw.githubusercontent.com/tactordagents/Tactord/main/public/tactord.svg" width="42" alt="Tactord mark"></p>

[![CI](https://github.com/tactordagents/sdk/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/tactordagents/sdk/actions/workflows/test.yml)

[Website](https://tactord.com) · [Ecosystem](https://github.com/tactordagents) · [Changelog](CHANGELOG.md)

Developer interface for the [CRE core](https://github.com/tactordagents/core). ESM runtime with TypeScript declarations; no API key, wallet or remote server required.

```sh
npm install
npm test
```

```js
import { createClient } from "./src/index.js";
const client = createClient({ capacity: 100 });
const plan = client.simulateAllocation([
  { id: "treasury", agent: "Treasury", amount: 80 },
  { id: "liquidity", agent: "Liquidity", amount: 50, allowPartial: true }
]);
console.log(plan.allocated, plan.deferred); // 100, 30
```

Methods: validateIntent, checkCapacity, simulateAllocation, detectConflicts, planExecution. The final two planning methods compute results, not transactions. Each call is stateless. The SDK pins the core Git commit and is not published to npm.

[Website](https://tactord.com) · [X](https://x.com/TactordAgents)

MIT.

## Tactord token

Ticker: **$TACTORD**  
Token contract address (project-supplied): `0x1d0c2ed0b02d2e6660b3ca6dd5f983e98d2681f4`

For project information, see the [official profile](https://github.com/tactordagents). The token address is not a deployment address for the CRE engine or reference contracts and is not required to run this repository.

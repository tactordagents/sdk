# Tactord SDK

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

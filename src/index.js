import { validateIntent, checkCapacity, planAllocation, detectConflicts } from "@tactordagents/core";

export { validateIntent, checkCapacity, planAllocation, detectConflicts };

/** A stateless local coordination client. Does not reserve or transfer funds. */
export function createClient({ capacity } = {}) {
  checkCapacity(capacity, []);
  return Object.freeze({
    validateIntent,
    checkCapacity: intents => checkCapacity(capacity, intents),
    simulateAllocation: intents => planAllocation(capacity, intents),
    detectConflicts: intents => detectConflicts(capacity, intents),
    planExecution: intents => planAllocation(capacity, intents)
  });
}

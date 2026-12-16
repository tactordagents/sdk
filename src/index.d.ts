import type { Intent, CapacitySummary, AllocationPlan, ConflictSummary } from "@tactordagents/core";
export * from "@tactordagents/core";
export interface CoordinationClient {
  validateIntent(intent: unknown): string[];
  checkCapacity(intents: readonly Intent[]): CapacitySummary;
  simulateAllocation(intents: readonly Intent[]): AllocationPlan;
  detectConflicts(intents: readonly Intent[]): ConflictSummary;
  planExecution(intents: readonly Intent[]): AllocationPlan;
}
export function createClient(config: { capacity: number }): Readonly<CoordinationClient>;

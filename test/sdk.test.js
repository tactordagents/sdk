import { test } from "node:test";
import assert from "node:assert/strict";
import { createClient } from "../src/index.js";
const intents = [{id:"a",agent:"Treasury",amount:80},{id:"b",agent:"Liquidity",amount:50,allowPartial:true}];
test("client delegates to pinned core",()=>{
  const client=createClient({capacity:100});
  assert.equal(client.checkCapacity(intents).shortfall,30);
  assert.equal(client.simulateAllocation(intents).allocated,100);
  assert.deepEqual(client.planExecution(intents),client.simulateAllocation(intents));
  assert.equal(client.detectConflicts(intents).constrainedIntents[0].id,"b");
  assert.equal(client.validateIntent(intents[0]).length,0);
});
test("invalid capacity rejected",()=>assert.throws(()=>createClient({capacity:-1}),RangeError));
test("simulations do not mutate or reserve capacity",()=>{
  const client=createClient({capacity:100});
  const first=client.simulateAllocation(intents);
  first.allocations[0].allocated=0;
  assert.equal(client.simulateAllocation(intents).allocations[0].allocated,80);
});

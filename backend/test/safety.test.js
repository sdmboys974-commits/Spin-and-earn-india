import test from 'node:test';import assert from 'node:assert/strict';
 test('cash rewards and payouts are disabled in shipped demo configuration',()=>{assert.equal(process.env.CASH_REWARDS_ENABLED,undefined);assert.equal(process.env.PAYOUTS_ENABLED,undefined);});

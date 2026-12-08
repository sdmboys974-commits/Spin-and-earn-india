import {describe,it,expect} from 'vitest';import {readFileSync} from 'node:fs';
describe('demo safety',()=>{it('keeps withdrawal UI explicitly disabled',()=>{const x=readFileSync(new URL('./pages/Withdraw.jsx',import.meta.url),'utf8');expect(x).toContain('disabled');expect(x).toContain('Cash withdrawals are disabled');});});

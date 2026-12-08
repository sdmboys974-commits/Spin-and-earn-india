export async function requestPayout(){ throw Object.assign(new Error('Payouts are disabled in this TEST-coin demo. Complete legal review and configure an approved provider before enabling payouts.'),{status:503}); }
// Provider adapter contract only. Implement against an approved provider's current API in a separately reviewed release.
export async function createProviderPayout(){ throw new Error('No payout provider configured'); }

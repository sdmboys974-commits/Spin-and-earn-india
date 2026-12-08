import { z } from 'zod';
export const phoneSchema = z.string().regex(/^\+[1-9]\d{7,14}$/, 'Use international phone format, e.g. +919876543210');
export const gameSchema = z.object({ game: z.enum(['spin','scratch']), idempotencyKey: z.string().uuid() });
export const withdrawalSchema = z.object({ amountCoins: z.number().int().min(100).max(10000), method: z.enum(['upi','paytm']), destination: z.string().min(5).max(150), idempotencyKey: z.string().uuid() });

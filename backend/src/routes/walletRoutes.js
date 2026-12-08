import {Router} from 'express';import {auth} from '../middleware/auth.js';import {wallet,transactions} from '../controllers/walletController.js';
const r=Router();r.get('/',auth,wallet);r.get('/transactions',auth,transactions);export default r;

import {Router} from 'express';import {auth} from '../middleware/auth.js';import {createPayout} from '../controllers/payoutController.js';
const r=Router();r.post('/',auth,createPayout);export default r;

import { Router } from 'express';import {auth} from '../middleware/auth.js';import {play,history} from '../controllers/gameController.js';
const r=Router();r.post('/play',auth,play);r.get('/history',auth,history);export default r;

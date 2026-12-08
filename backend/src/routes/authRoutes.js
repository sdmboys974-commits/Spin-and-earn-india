import { Router } from 'express';
import { requestOtp,verifyOtp,me } from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
const r=Router();r.post('/otp/request',requestOtp);r.post('/otp/verify',verifyOtp);r.get('/me',auth,me);export default r;

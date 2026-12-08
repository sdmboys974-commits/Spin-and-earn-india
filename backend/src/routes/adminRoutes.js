import {Router} from 'express';import {auth} from '../middleware/auth.js';import {adminOnly} from '../middleware/admin.js';import {overview,users,setCampaign} from '../controllers/adminController.js';
const r=Router();r.use(auth,adminOnly);r.get('/overview',overview);r.get('/users',users);r.patch('/campaigns/:id',setCampaign);export default r;

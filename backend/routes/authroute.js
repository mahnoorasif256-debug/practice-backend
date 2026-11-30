import { Router } from "express";
import {signup , login , Forgetpass , Resestpass ,userProfile }from '../controller/authcontroll.js';
import {middlewareToProtect} from '../middleware/authmiddle.js';

const router = Router();


router.post('/signup' , signup);
router.post('/login' , login);
router.post('/forgot-password', Forgetpass);
router.post('/reset-password', Resestpass );
router.get('/profile',middlewareToProtect, userProfile);


export default router;

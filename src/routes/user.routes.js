import { Router } from 'express';
import dotenv from 'dotenv';
import { createUser, loginUser } from '../controller/login.controller.js';

dotenv.config();

const userRoutes = Router();


userRoutes.post('/register',createUser);
userRoutes.post('/login',loginUser);

export default userRoutes;
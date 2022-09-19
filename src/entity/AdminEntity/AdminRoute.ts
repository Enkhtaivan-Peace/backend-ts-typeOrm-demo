import { Router } from 'express';
import { getAllAdmins } from './AdminController';

const router = Router();

router.get('/', getAllAdmins);

export default router;

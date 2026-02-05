import express from 'express';
import { getAllBanners } from '../controllers/bannerController';

const router = express.Router();
router.get('/', getAllBanners); 
export default router;
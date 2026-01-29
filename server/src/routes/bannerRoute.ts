import express from 'express';
import { getAllBanners } from '../controllers/bannerController';

const router = express.Router();
router.get('/', getAllBanners); // GET /api/banners
export default router;
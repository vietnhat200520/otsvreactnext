import express from 'express';
import { getAllCard } from '../controllers/cardContoller';
const router = express.Router();
router.get('/', getAllCard);
export default router;
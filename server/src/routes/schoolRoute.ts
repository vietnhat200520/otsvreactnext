import express from 'express'
import {getAllSchool} from '../controllers/schoolController';


const router = express.Router();
router.get('/', getAllSchool);
export default router;
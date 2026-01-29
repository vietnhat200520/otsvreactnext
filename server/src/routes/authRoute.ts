import express from 'express';
import { register, login, checkAuth } from '../controllers/authController';

const router = express.Router();

// Route cho Đăng ký (POST)
router.post('/register', register);

// Route cho Đăng nhập (POST) - Nơi tạo Cookie
router.post('/login', login);

// Route kiểm tra trạng thái đăng nhập (GET) - Đọc Cookie
router.get('/me', checkAuth);

export default router;
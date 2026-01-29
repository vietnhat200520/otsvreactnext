// controllers/authController.ts
import { Request, Response } from 'express';
import User from '../models/User';
import { hashPassword } from '../utils/auth';

export const register = async (req: Request, res: Response) => {
    try {
        const { username, password, fullName, email, phone } = req.body;

        // Băm mật khẩu trước khi lưu
        const hashedPassword = hashPassword(password);

        const newUser = new User({
            id: Date.now(), // Tạo ID tạm thời
            username,
            password: hashedPassword,
            fullName,
            email,
            phone,
        });

        await newUser.save();
        res.status(201).json({ message: "Đăng ký thành công!" });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;

        // 1. Tìm user
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ message: "Người dùng không tồn tại" });

        // 2. So sánh mật khẩu bằng cách băm pass gửi lên và đối chiếu với DB
        if (user.password !== hashPassword(password)) {
            return res.status(401).json({ message: "Mật khẩu không chính xác" });
        }

        // 3. Tạo Cookie và trả về
        // Lưu trữ thông tin định danh (ví dụ username) vào cookie
        res.cookie('session_id', user.username, {
            httpOnly: true, // Bảo mật: Client-side JS không đọc được
            maxAge: 24 * 60 * 60 * 1000, // 1 ngày
            sameSite: 'lax',
        });

        res.status(200).json({ 
            message: "Đăng nhập thành công",
            user: { fullName: user.fullName, email: user.email } 
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }

   
};
export const checkAuth = (req: Request, res: Response) => {
  const sessionId = req.cookies.session_id; // Đọc cookie từ request

  if (sessionId) {
      res.status(200).json({ authenticated: true, user: sessionId });
  } else {
      res.status(401).json({ authenticated: false });
  }
};
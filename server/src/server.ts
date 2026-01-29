import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db'; 
import authRoutes from './routes/authRoute'; 
import bannerRoute from './routes/bannerRoute';
import cardRoute from './routes/cardRoute';
import schoolRoute from './routes/schoolRoute';


// 1. Cấu hình môi trường
dotenv.config();

// 2. Kết nối Database
connectDB();

const app = express();


app.use(cors());

app.use(express.json()); 
app.use(cookieParser())

app.use('/api/auth', authRoutes);
app.use('/api/banners',bannerRoute);
app.use('/api/schools',schoolRoute);
app.use('/api/cards', cardRoute);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server đang chạy tại: http://localhost:${PORT}`);
});
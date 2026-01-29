import mongoose from 'mongoose';
import dotenv from 'dotenv';


dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      console.error(' Lỗi: MONGO_URI chưa được định nghĩa trong file .env');
      process.exit(1);
    }

    
    await mongoose.connect(mongoURI);

    console.log(' Kết nối MongoDB thành công (Mongoose v6)');
  } catch (error) {
    console.error(' Kết nối MongoDB thất bại:', (error as Error).message);
    
    process.exit(1);
  }
};

export default connectDB;
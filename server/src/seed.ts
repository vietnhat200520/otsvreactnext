import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Import các Models của bạn
import User from './models/User';
import School from './models/School';
import Card from './models/Card';
import Banner from './models/Banner';

dotenv.config();

const seedDB = async () => {
  try {
   
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
      console.error(' Lỗi: MONGO_URI chưa được định nghĩa trong file .env');
      process.exit(1);
    }
    
    await mongoose.connect(mongoURI);
    console.log(' Đã kết nối MongoDB để thực hiện Seed...');

    
    const importData = async (model: any, jsonFileName: string) => {
      const filePath = path.join(__dirname, 'data', jsonFileName);
      
      if (fs.existsSync(filePath)) {
        const rawData = fs.readFileSync(filePath, 'utf-8');
        const jsonData = JSON.parse(rawData);
        
      
        await model.deleteMany({}); 
        
        // Chèn dữ liệu mới vào collection
        await model.insertMany(jsonData);
        console.log(` Thành công: Đã nạp ${jsonData.length} mục vào ${model.collection.name}`);
      } else {
        console.log(` Bỏ qua: Không tìm thấy file ${jsonFileName} trong thư mục src/data/`);
      }
    };

    
    await importData(User, 'user.json');
    await importData(School, 'school.json');
    await importData(Card, 'card.json');
    await importData(Banner, 'banner.json');

    console.log(' TẤT CẢ DỮ LIỆU ĐÃ ĐƯỢC ĐẨY VÀO MONGO!');
    process.exit(0);

  } catch (error) {
    console.error(' Lỗi nghiêm trọng khi Seed:', error);
    process.exit(1);
  }
};

seedDB();
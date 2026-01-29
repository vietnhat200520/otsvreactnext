import { Schema, model, Document } from 'mongoose';

// 1. Định nghĩa Interface cho Lesson (Bài học)
interface ILesson {
  id: string;
  order: string;
  type: 'reading' | 'video';
  title: string;
  subTitle: string;
  progress: string;
}

// 2. Định nghĩa Interface cho Section (Chương/Phần)
interface ISection {
  sectionId: string;
  title: string;
  description: string;
  displayType: string;
  lessons: ILesson[];
}

// 3. Định nghĩa Interface chính cho Card (Khóa học)
export interface ICard extends Document {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  color: string;
  school: string;
  branch: string;
  Introduction: string[];
  sections: ISection[];
}

// --- TẠO SCHEMA CON ---

const lessonSchema = new Schema<ILesson>({
  id: { type: String, required: true },
  order: { type: String, required: true },
  type: { type: String, enum: ['reading', 'video'], required: true },
  title: { type: String, required: true },
  subTitle: { type: String },
  progress: { type: String, default: "-" }
}, { _id: false }); // _id: false để tránh tạo ID riêng cho từng bài học nếu không cần thiết

const sectionSchema = new Schema<ISection>({
  sectionId: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  displayType: { type: String, default: "accordion" },
  lessons: [lessonSchema] // Lồng mảng bài học vào chương
}, { _id: false });

// --- TẠO SCHEMA CHÍNH ---

const cardSchema = new Schema<ICard>({
  id: { type: Number, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  rating: { type: Number, default: 0 },
  price: { type: String },
  color: { type: String },
  school: { type: String },
  branch: { type: String },
  Introduction: [{ type: String }],
  sections: [sectionSchema] // Lồng mảng chương vào khóa học
}, {
  timestamps: true // Tự động tạo createdAt và updatedAt
});

// Xuất Model
const Card = model<ICard>('Card', cardSchema);
export default Card;
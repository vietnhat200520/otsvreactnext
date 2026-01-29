
import { Schema, model, Document } from 'mongoose';


interface IUser extends Document {
    id: number;
    username: string;
    password: string;
    fullName: string;
    email: string;
   phone: string; 
    
    createdAt: Date;
}


const userSchema = new Schema<IUser>({
    id: { type: Number, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required:true},
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone:{ type: String},
   
  
    createdAt: { type: Date, default: Date.now }
});


const User = model<IUser>('User', userSchema);
export default User;
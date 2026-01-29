import { Schema, model, Document} from 'mongoose';
interface IBanner extends Document {
    id: number;
    link: string;
    alt:string;
    

}
const bannerSchema =new Schema<IBanner> ({
id:{type:Number, required:true, unique:true },
link:{type:String,required:true},
alt:{type:String,required:true},

});
const Banner = model<IBanner>('Banner', bannerSchema);
export default Banner;
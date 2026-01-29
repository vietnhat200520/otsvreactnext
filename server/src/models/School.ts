import { Schema, model, Document} from "mongoose";
    interface ISchool extends Document {
        id:number;
        slug:string;
        school: string;
        href: string;
        branch: string[];
        image: string;
       
    }
    const schoolSchema = new Schema<ISchool>({
        id: {type:Number, required:true, unique:true},
        slug: {type:String, required:true},
        school: {type:String, required:true},
        href: {type:String},
        branch: [{type:String}],
        image: {type:String},



    });
    const School = model<ISchool>('School', schoolSchema);

export default School;
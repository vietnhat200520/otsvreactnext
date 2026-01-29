import{ Request, Response } from 'express';
import School from '../models/School'
 export const getAllSchool= async (req: Request, res: Response ) => {
    try{
        const schools = await School.find();
        res.status(200).json(schools);
        
    } catch (error:any) {
        res.status(500).json({error: error.message})
    }
 };
import { Request, Response } from 'express'
import Card from '../models/Card';
export const getAllCard = async (req: Request, res: Response) => {
try {
    const cards = await Card.find();
    res.status(200).json(cards);

} catch (error: any) {
    res.status(500).json({error: error.messge});
}


};
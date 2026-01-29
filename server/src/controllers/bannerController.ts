import { Request, Response } from 'express';
import Banner from '../models/Banner';

export const getAllBanners = async (req: Request, res: Response) => {
    try {
        const banners = await Banner.find(); 
        res.status(200).json(banners);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
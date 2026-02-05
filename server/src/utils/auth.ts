import crypto from 'crypto';

const SALT = 'jketthwoamo3u45i754fijnulw4yewa8hnxg45jkfg45i754fijnulw4yewa8hnxg45jkfg'; // Một chuỗi bí mật bất kỳ

export const hashPassword = (password: string): string => {
    return crypto.createHmac('sha256', SALT)
                 .update(password)
                 .digest('hex');
};
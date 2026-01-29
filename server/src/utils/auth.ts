import crypto from 'crypto';

const SALT = 'jketthwoamo3'; // Một chuỗi bí mật bất kỳ

export const hashPassword = (password: string): string => {
    return crypto.createHmac('sha256', SALT)
                 .update(password)
                 .digest('hex');
};
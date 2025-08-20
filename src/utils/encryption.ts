import crypto from 'crypto';

const algorithm = 'aes-256-cbc';

export const encrypt = (text: string) => {
    const cipher = crypto.createCipheriv(algorithm, process.env.ENCRYPTION_KEY!, process.env.IV!);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
};

export const decrypt = (encrypted: string) => {
    const decipher = crypto.createDecipheriv(algorithm, process.env.ENCRYPTION_KEY!, process.env.IV!);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
};
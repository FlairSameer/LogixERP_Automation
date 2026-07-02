import * as crypto from 'crypto';

// The secret key must be exactly 32 characters long
const SECRET_KEY = process.env.CRYPTO_KEY || 'your-super-secret-32-char-key!!'; 
const ALGORITHM = 'aes-256-cbc';
const IV_LENGTH = 16; // For AES, this is always 16 bytes

export class CryptoUtil {
    /**
     * Encrypts plain text into a secure string format
     */
    static encrypt(text: string): string {
        const iv = crypto.randomBytes(IV_LENGTH);
        const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(SECRET_KEY), iv);
        let encrypted = cipher.update(text);
        encrypted = Buffer.concat([encrypted, cipher.final()]);
        
        // Returns IV and Encrypted Text joined together
        return iv.toString('hex') + ':' + encrypted.toString('hex');
    }

    /**
     * Decrypts an encrypted string back to plain text
     */
    static decrypt(text: string): string {
        const textParts = text.split(':');
        const iv = Buffer.from(textParts.shift()!, 'hex');
        const encryptedText = Buffer.from(textParts.join(':'), 'hex');
        const decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(SECRET_KEY), iv);
        let decrypted = decipher.update(encryptedText);
        decrypted = Buffer.concat([decrypted, decipher.final()]);
        
        return decrypted.toString();
    }
}
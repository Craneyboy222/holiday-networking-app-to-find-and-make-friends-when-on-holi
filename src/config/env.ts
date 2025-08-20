import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://localhost:5432/enterpriseapp';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'enterpriseapp-bucket';
export const FIREBASE_SERVER_KEY = process.env.FIREBASE_SERVER_KEY || 'default_firebase_key';
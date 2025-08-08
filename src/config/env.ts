import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const DB_HOST = process.env.DB_HOST || 'localhost';
export const DB_PORT = parseInt(process.env.DB_PORT, 10) || 5432;
export const DB_USER = process.env.DB_USER || 'user';
export const DB_PASSWORD = process.env.DB_PASSWORD || 'password';
export const DB_NAME = process.env.DB_NAME || 'health_insurance_app';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'my-s3-bucket';
import AWS from 'aws-sdk';
import { Logger } from './logger';

const s3 = new AWS.S3();

export async function uploadFile(bucketName: string, key: string, body: Buffer) {
  try {
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: body
    };
    await s3.upload(params).promise();
    Logger.info(`File uploaded to ${bucketName}/${key}`);
  } catch (error) {
    Logger.error(`Failed to upload file: ${error.message}`);
    throw new Error('File upload failed');
  }
}

export async function downloadFile(bucketName: string, key: string): Promise<Buffer> {
  try {
    const params = {
      Bucket: bucketName,
      Key: key
    };
    const data = await s3.getObject(params).promise();
    return data.Body as Buffer;
  } catch (error) {
    Logger.error(`Failed to download file: ${error.message}`);
    throw new Error('File download failed');
  }
}

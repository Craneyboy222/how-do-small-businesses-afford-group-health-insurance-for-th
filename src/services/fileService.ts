import { S3 } from 'aws-sdk';
import fs from 'fs';
import path from 'path';

class FileService {
  private s3: S3;

  constructor() {
    this.s3 = new S3();
  }

  async uploadFile(filePath: string, bucketName: string) {
    try {
      const fileContent = fs.readFileSync(filePath);
      const params = {
        Bucket: bucketName,
        Key: path.basename(filePath),
        Body: fileContent,
      };
      return await this.s3.upload(params).promise();
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  }
}

export default new FileService();
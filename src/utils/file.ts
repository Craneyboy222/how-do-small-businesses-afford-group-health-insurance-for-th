import AWS from 'aws-sdk';
import fs from 'fs';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const uploadFile = (filePath, bucketName, key) => {
  const fileContent = fs.readFileSync(filePath);

  const params = {
    Bucket: bucketName,
    Key: key,
    Body: fileContent
  };

  return s3.upload(params).promise();
};

export const deleteFile = (bucketName, key) => {
  const params = {
    Bucket: bucketName,
    Key: key
  };

  return s3.deleteObject(params).promise();
};
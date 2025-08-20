import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export function uploadFile(bucketName: string, key: string, body: Buffer) {
  return s3.upload({
    Bucket: bucketName,
    Key: key,
    Body: body
  }).promise();
}
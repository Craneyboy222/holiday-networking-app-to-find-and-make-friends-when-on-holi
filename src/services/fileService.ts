import AWS from 'aws-sdk';
import { Request, Response } from 'express';

AWS.config.update({ region: 'us-west-2' });
const s3 = new AWS.S3();

export class FileService {
  async uploadFile(req: Request, res: Response) {
    const file = req.file;
    const params = {
      Bucket: 'your-bucket-name',
      Key: file.originalname,
      Body: file.buffer,
    };
    try {
      const data = await s3.upload(params).promise();
      res.json({ message: 'File uploaded successfully', url: data.Location });
    } catch (error) {
      console.error('Error uploading file:', error);
      res.status(500).json({ message: 'File upload failed' });
    }
  }

  async deleteFile(req: Request, res: Response) {
    const { fileName } = req.params;
    const params = {
      Bucket: 'your-bucket-name',
      Key: fileName,
    };
    try {
      await s3.deleteObject(params).promise();
      res.json({ message: 'File deleted successfully' });
    } catch (error) {
      console.error('Error deleting file:', error);
      res.status(500).json({ message: 'File deletion failed' });
    }
  }
}
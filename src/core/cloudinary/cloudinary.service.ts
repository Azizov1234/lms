import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import cloudinary from './cloudinary.config';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class CloudinaryService {

  async uploadFile(file: Express.Multer.File): Promise<string> {
    if (file.mimetype.startsWith('video/')) {
      return this.uploadVideo(file);
    }
    return this.uploadImage(file);
  }

  private uploadImage(file: Express.Multer.File): Promise<string> {
    return new Promise((res, rej) => {
      cloudinary.uploader.upload_stream(
        { folder: 'user', resource_type: 'image' },
        (error, result: UploadApiResponse) => {
          if (error) return rej(error);
          res(result?.secure_url);
        }
      ).end(file.buffer);
    });
  }

  private async uploadVideo(file: Express.Multer.File): Promise<string> {
    const tempDir = 'C:\\Temp';
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const tempPath = path.join(tempDir, `video_${Date.now()}.tmp`);

    try {
      await fs.promises.writeFile(tempPath, file.buffer);

      const fileSizeMB = file.buffer.length / (1024 * 1024);
      const timeout = Math.max(60000, fileSizeMB * 10000);

      console.log(`Video hajmi: ${fileSizeMB.toFixed(2)}MB, Timeout: ${(timeout / 1000).toFixed(0)}s`);

      const result = await cloudinary.uploader.upload_large(tempPath, {
        folder: 'user',
        resource_type: 'video',
        chunk_size: 6000000,
        timeout,
      });

      return result.secure_url;

    } finally {
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    }
  }
}
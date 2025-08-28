import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { OcrService } from './ocr.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('ocr')
export class OcrController {
  constructor(private readonly ocrService: OcrService) {}

  @Post('upload-pdf')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async uploadPdf(@UploadedFile() file: Express.Multer.File) {
    const filePath = `./uploads/${file.filename}`;
    const extractedText = await this.ocrService.extractTextFromPdf(filePath);
    //const improvedText = await this.ocrService.improveTextWithAI(extractedText);

    return {
      originalText: extractedText,
      //improvedText: improvedText,
    };
  }
}

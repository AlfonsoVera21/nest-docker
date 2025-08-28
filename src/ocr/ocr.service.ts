import { Injectable } from '@nestjs/common';
import { OpenAI } from 'openai';
import * as fs from 'fs';
import * as pdfParse from 'pdf-parse';

@Injectable()
export class OcrService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async extractTextFromPdf(pdfPath: string): Promise<string> {
    const dataBuffer = fs.readFileSync(pdfPath);
    const { text } = await pdfParse(dataBuffer);
    return text;
  }

  async improveTextWithAI(text: string): Promise<string> {
    const response = await this.openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'Corrige y formatea texto extraído de un PDF.',
        },
        { role: 'user', content: `Procesa este texto: "${text}"` },
      ],
    });
    return response.choices[0].message.content ?? '';
  }
}

import { Controller, Get, Post, Body } from '@nestjs/common';
import { DatabaseAnalyzerService } from './database-analyzer.service';

@Controller('database-analyzer')
export class DatabaseAnalyzerController {
  constructor(private readonly analyzerService: DatabaseAnalyzerService) {}

  // Endpoint اول: تست ساختار متنی دیتابیس
  @Get('schema')
  async getDbSchema() {
    const schema = await this.analyzerService.getSchemaDescription();
    return { schema };
  }

  // Endpoint دوم: ارسال سوال متنی و اجرای هوش مصنوعی
  @Post('query')
  async ask(@Body('question') question: string) {
    const dataResult = await this.analyzerService.askDatabase(question);
    return {
      success: true,
      question: question,
      result: dataResult,
    };
  }
}




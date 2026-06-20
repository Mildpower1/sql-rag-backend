import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseAnalyzerService } from './database-analyzer.service';
import { DatabaseAnalyzerController } from './database-analyzer.controller';

@Module({
  imports: [ConfigModule], 
  providers: [DatabaseAnalyzerService],
  controllers: [DatabaseAnalyzerController],
})
export class DatabaseAnalyzerModule {}

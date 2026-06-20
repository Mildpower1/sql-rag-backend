import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseAnalyzerService } from './database-analyzer.service';

describe('DatabaseAnalyzerService', () => {
  let service: DatabaseAnalyzerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DatabaseAnalyzerService],
    }).compile();

    service = module.get<DatabaseAnalyzerService>(DatabaseAnalyzerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

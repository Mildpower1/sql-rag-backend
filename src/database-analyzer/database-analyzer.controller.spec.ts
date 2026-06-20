import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseAnalyzerController } from './database-analyzer.controller';

describe('DatabaseAnalyzerController', () => {
  let controller: DatabaseAnalyzerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DatabaseAnalyzerController],
    }).compile();

    controller = module.get<DatabaseAnalyzerController>(DatabaseAnalyzerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

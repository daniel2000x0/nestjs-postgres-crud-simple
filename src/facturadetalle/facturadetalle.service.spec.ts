import { Test, TestingModule } from '@nestjs/testing';
import { FacturadetalleService } from './facturadetalle.service';

describe('FacturadetalleService', () => {
  let service: FacturadetalleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FacturadetalleService],
    }).compile();

    service = module.get<FacturadetalleService>(FacturadetalleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

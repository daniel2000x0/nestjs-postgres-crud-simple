import { Test, TestingModule } from '@nestjs/testing';
import { CompraClienteService } from './compra-cliente.service';

describe('CompraClienteService', () => {
  let service: CompraClienteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CompraClienteService],
    }).compile();

    service = module.get<CompraClienteService>(CompraClienteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

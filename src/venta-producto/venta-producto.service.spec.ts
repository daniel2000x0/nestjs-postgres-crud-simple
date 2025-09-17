import { Test, TestingModule } from '@nestjs/testing';
import { VentaProductoService } from './venta-producto.service';

describe('VentaProductoService', () => {
  let service: VentaProductoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VentaProductoService],
    }).compile();

    service = module.get<VentaProductoService>(VentaProductoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

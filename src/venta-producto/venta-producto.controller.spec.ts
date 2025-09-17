import { Test, TestingModule } from '@nestjs/testing';
import { VentaProductoController } from './venta-producto.controller';
import { VentaProductoService } from './venta-producto.service';

describe('VentaProductoController', () => {
  let controller: VentaProductoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VentaProductoController],
      providers: [VentaProductoService],
    }).compile();

    controller = module.get<VentaProductoController>(VentaProductoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

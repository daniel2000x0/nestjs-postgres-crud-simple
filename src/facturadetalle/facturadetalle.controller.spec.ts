import { Test, TestingModule } from '@nestjs/testing';
import { FacturadetalleController } from './facturadetalle.controller';
import { FacturadetalleService } from './facturadetalle.service';

describe('FacturadetalleController', () => {
  let controller: FacturadetalleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FacturadetalleController],
      providers: [FacturadetalleService],
    }).compile();

    controller = module.get<FacturadetalleController>(FacturadetalleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { CompraClienteController } from './compra-cliente.controller';
import { CompraClienteService } from './compra-cliente.service';

describe('CompraClienteController', () => {
  let controller: CompraClienteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompraClienteController],
      providers: [CompraClienteService],
    }).compile();

    controller = module.get<CompraClienteController>(CompraClienteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

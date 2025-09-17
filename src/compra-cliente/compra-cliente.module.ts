import { Module } from '@nestjs/common';
import { CompraClienteService } from './compra-cliente.service';
import { CompraClienteController } from './compra-cliente.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompraCliente } from './entities/compra-cliente.entity';

@Module({
  imports:[TypeOrmModule.forFeature([CompraCliente])],
  controllers: [CompraClienteController],
  providers: [CompraClienteService],
})
export class CompraClienteModule {}

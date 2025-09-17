import { Module } from '@nestjs/common';
import { VentaProductoService } from './venta-producto.service';
import { VentaProductoController } from './venta-producto.controller';
import { VentaProducto } from './entities/venta-producto.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
    imports:[TypeOrmModule.forFeature([VentaProducto])],
  controllers: [VentaProductoController],
  providers: [VentaProductoService],
})
export class VentaProductoModule {}

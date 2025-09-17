import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VentaModule } from './venta/venta.module';
import { ClienteModule } from './cliente/cliente.module';
import { FacturaModule } from './factura/factura.module';
import { FacturadetalleModule } from './facturadetalle/facturadetalle.module';
import { ProductoModule } from './producto/producto.module';
import { EmpleadoModule } from './empleado/empleado.module';
import { VentaProductoModule } from './venta-producto/venta-producto.module';
import { ProveedorModule } from './proveedor/proveedor.module';
import { CompraClienteModule } from './compra-cliente/compra-cliente.module';

@Module({
  imports: [
    VentaModule,
    ClienteModule,
    FacturaModule,
    FacturadetalleModule,
    ProductoModule,
    EmpleadoModule,
    VentaProductoModule,
    ProveedorModule,
    CompraClienteModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

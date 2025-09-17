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
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
       // Carga variables desde .env automáticamente
    ConfigModule.forRoot({
      isGlobal: true, // disponible en toda la app
    }),

    // Configuración de TypeORM con variables del .env
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // solo en desarrollo
      }),
    }),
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

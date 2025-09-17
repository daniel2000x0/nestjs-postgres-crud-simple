import { Module } from '@nestjs/common';
import { FacturadetalleService } from './facturadetalle.service';
import { FacturadetalleController } from './facturadetalle.controller';
import { FacturaDetalle } from './entities/facturadetalle.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
    imports:[TypeOrmModule.forFeature([FacturaDetalle])],
  controllers: [FacturadetalleController],
  providers: [FacturadetalleService],
})
export class FacturadetalleModule {}

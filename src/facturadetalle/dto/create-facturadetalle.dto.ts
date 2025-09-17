import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Min,
} from 'class-validator';
import { TipoFactura, TipoPago } from '../../enum/enum';

export class CreateFacturaDetalleDto {
  @IsNumber()
  id_factura: number;

  @IsEnum(TipoFactura)
  tipo: TipoFactura;

  @IsString()
  @Length(1, 100)
  descr_factura: string;

  @IsNumber()
  @Min(0.01)
  costo_asoc: number;

  @IsNumber()
  iva: number;

  @IsEnum(TipoPago)
  medio_de_pago: TipoPago;

  @IsString()
  @Length(1, 100)
  descr_pago: string;
}

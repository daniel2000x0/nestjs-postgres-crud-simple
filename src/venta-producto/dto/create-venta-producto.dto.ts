import { IsNumber, IsInt, Min } from 'class-validator';

export class CreateVentaProductoDto {
  @IsNumber()
  id_venta: number;

  @IsNumber()
  id_producto: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}


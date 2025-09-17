import { IsInt } from 'class-validator';

export class CreateVentaDto {
  @IsInt()
  id_empleado: number;

  @IsInt()
  id_factura: number;
}

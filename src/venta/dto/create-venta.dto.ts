import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateVentaDto {
  @IsNotEmpty()
  @IsInt()
  id_empleado: number;

  @IsNotEmpty()
  @IsInt()
  id_factura: number;
}


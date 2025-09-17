import { IsNumber } from 'class-validator';

export class CreateCompraClienteDto {
  @IsNumber()
  id_venta: number;

  @IsNumber()
  id_cliente: number;
}

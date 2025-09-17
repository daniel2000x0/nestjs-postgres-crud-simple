import { PartialType } from '@nestjs/mapped-types';
import { CreateCompraClienteDto } from './create-compra-cliente.dto';

export class UpdateCompraClienteDto extends PartialType(CreateCompraClienteDto) {}

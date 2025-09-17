import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturadetalleDto } from './create-facturadetalle.dto';

export class UpdateFacturadetalleDto extends PartialType(CreateFacturadetalleDto) {}

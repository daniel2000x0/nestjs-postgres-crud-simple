import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaDetalleDto } from './create-facturadetalle.dto';


export class UpdateFacturadetalleDto extends PartialType(CreateFacturaDetalleDto ) {}

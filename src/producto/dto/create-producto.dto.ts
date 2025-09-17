import {
  IsNumber,
  IsString,
  IsOptional,
  IsPositive,
  IsInt,
  Length,
  Min
} from 'class-validator';

export class CreateProductoDto {
  @IsNumber()
  id_proveedor: number;

  @IsString()
  @Length(1, 100)
  codigo: string;

  @IsOptional()
  @IsString()
  @Length(1, 600)
  imagen?: string;

  @IsString()
  @Length(1, 100)
  nombre: string;

  @IsString()
  @Length(1, 60)
  marca: string;

  @IsString()
  @Length(1, 60)
  tipo: string;

  @IsString()
  @Length(1, 60)
  grupo: string;

  @IsNumber()
  @Min(0.001)
  peso: number;

  @IsNumber()
  @Min(0.001)
  precio_unidad: number;

  @IsInt()
  @Min(1)
  stock: number;
}


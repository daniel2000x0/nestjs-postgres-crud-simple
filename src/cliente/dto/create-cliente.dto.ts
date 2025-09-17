import { IsString, IsOptional, Length } from 'class-validator';

export class CreateClienteDto {
  @IsString()
  @Length(1, 30)
  nombre: string;

  @IsString()
  @Length(1, 30)
  apellido: string;

  @IsString()
  @Length(1, 20)
  tipo_doc: string;

  @IsString()
  @Length(1, 20)
  nro_doc: string;

  @IsString()
  @Length(1, 40)
  nro_tel_princ: string;

  @IsOptional()
  @IsString()
  @Length(1, 40)
  nro_tel_sec?: string;

  @IsOptional()
  @IsString()
  @Length(1, 40)
  email?: string;
}

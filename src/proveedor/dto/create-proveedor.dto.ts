import {
  IsString,
  Length,
  IsOptional,
  IsEmail
} from 'class-validator';

export class CreateProveedorDto {
  @IsString()
  @Length(1, 60)
  empresa: string;

  @IsString()
  @Length(1, 100)
  tipo_producto: string;

  @IsString()
  @Length(1, 60)
  direccion: string;

  @IsString()
  @Length(1, 40)
  nro_tel_princ: string;

  @IsOptional()
  @IsString()
  @Length(1, 40)
  nro_tel_sec?: string;

  @IsString()
  @IsEmail()
  @Length(1, 60)
  email: string;
}



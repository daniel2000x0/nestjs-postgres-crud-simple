import {
  IsString,
  IsOptional,
  IsNumber,
  IsDateString,
  IsPhoneNumber,
  IsEmail,
  Min,
  Length
} from 'class-validator';

export class CreateEmpleadoDto {
  @IsString()
  @Length(1, 30)
  nombre: string;

  @IsString()
  @Length(1, 30)
  apellido: string;

  @IsNumber()
  @Min(18)
  edad: number;

  @IsDateString()
  fecha_nac: string;

  @IsString()
  @Length(1, 50)
  tipo_doc: string;

  @IsString()
  @Length(1, 20)
  nro_doc: string;

  @IsString()
  @Length(1, 30)
  cuil: string;

  @IsString()
  @Length(1, 40)
  direccion: string;

  @IsString()
  @Length(1, 40)
  nro_tel_princ: string;

  @IsOptional()
  @IsString()
  @Length(1, 40)
  nro_tel_sec?: string;

  @IsOptional()
  @IsEmail()
  @Length(1, 40)
  email?: string;

  @IsString()
  @Length(1, 40)
  cargo: string;

  @IsString()
  @Length(1, 30)
  antiguedad: string;

  @IsDateString()
  fecha_ingreso: string;

  @IsNumber()
  @Min(0.01)
  salario_anual: number;
}


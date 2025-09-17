import {
  IsString,
  Length,
  IsDateString,
  IsNumber,
  Min,
  Matches,
} from 'class-validator';

export class CreateFacturaDto {
  @IsString()
  @Length(1, 200)
  numero: string;

  @IsString()
  @Length(1, 200)
  codigo: string;

  @IsDateString()
  fecha: string; // ISO date format (yyyy-mm-dd)

  @Matches(/^([0-1]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/, {
    message: 'La hora debe estar en formato HH:mm o HH:mm:ss',
  })
  hora: string;

  @IsNumber()
  @Min(0.01)
  importe_total: number;
}

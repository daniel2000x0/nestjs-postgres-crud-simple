import { Entity, PrimaryGeneratedColumn, Column, Unique, Check } from 'typeorm';

@Entity('proveedores')
@Unique(['id'])
@Check(`empresa <> '' AND tipo_producto <> '' AND direccion <> '' AND nro_tel_princ <> '' AND nro_tel_sec <> '' AND email <> ''`)
export class Proveedor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 60 })
  empresa: string;

  @Column({ length: 100 })
  tipo_producto: string;

  @Column({ length: 60 })
  direccion: string;

  @Column({ length: 40 })
  nro_tel_princ: string;

  @Column({ length: 40, nullable: true })
  nro_tel_sec: string;

  @Column({ length: 60 })
  email: string;
}

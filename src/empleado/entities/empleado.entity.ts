import { Entity, PrimaryGeneratedColumn, Column, Unique, Check } from 'typeorm';

@Entity('empleados')
@Unique(['id'])
@Unique(['nombre', 'apellido'])
@Unique(['tipo_doc', 'nro_doc'])
@Unique(['nro_doc', 'cuil'])
@Unique(['nro_tel_princ'])
@Check('edad >= 18')
@Check('fecha_nac < CURRENT_DATE')
@Check('fecha_ingreso <= CURRENT_DATE')
@Check('salario_anual > 0')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 30 })
  nombre: string;

  @Column({ length: 30 })
  apellido: string;

  @Column()
  edad: number;

@Column({ nullable: true })
  fecha_nac: Date;

  @Column({ length: 50 })
  tipo_doc: string;

  @Column({ length: 20 })
  nro_doc: string;

  @Column({ length: 30 })
  cuil: string;

  @Column({ length: 40 })
  direccion: string;

  @Column({ length: 40 })
  nro_tel_princ: string;

  @Column({ length: 40, nullable: true })
  nro_tel_sec: string;

  @Column({ length: 40, nullable: true })
  email: string;

  @Column({ length: 40 })
  cargo: string;

  @Column({ length: 30 })
  antiguedad: string;

  @Column({nullable: true} )
  fecha_ingreso: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  salario_anual: number;
}


import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity('clientes')
@Unique(['id'])
@Unique(['nombre', 'apellido'])
@Unique(['nro_doc', 'tipo_doc'])
@Unique(['nro_tel_princ'])
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 30 })
  nombre: string;

  @Column({ length: 30 })
  apellido: string;

  @Column({ length: 20 })
  tipo_doc: string;

  @Column({ length: 20 })
  nro_doc: string;

  @Column({ length: 40 })
  nro_tel_princ: string;

  @Column({ length: 40, nullable: true })
  nro_tel_sec: string;

  @Column({ length: 40, nullable: true })
  email: string;
}

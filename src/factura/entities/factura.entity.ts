import { Entity, PrimaryGeneratedColumn, Column, Unique, Check } from 'typeorm';

@Entity('facturas')
@Unique(['id'])
@Check(`codigo <> '' AND numero <> ''`)
@Check(`(fecha <= CURRENT_DATE OR fecha >= CURRENT_DATE)`)
@Check(`(hora <= CURRENT_TIME OR hora >= CURRENT_TIME)`)
@Check(`importe_total > 0`)
export class Factura {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  numero: string;

  @Column({ length: 200 })
  codigo: string;

  @Column({nullable: true})
  fecha: Date;

  @Column({ type: 'time' })
  hora: string;

  @Column('decimal', { precision: 10, scale: 2 })
  importe_total: number;
}

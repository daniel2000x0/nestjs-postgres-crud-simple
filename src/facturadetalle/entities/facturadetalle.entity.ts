import { TipoFactura, TipoPago } from 'src/enum/enum';
import { Factura } from 'src/factura/entities/factura.entity';
import { Entity, PrimaryGeneratedColumn, Column, Unique, Check, ManyToOne, JoinColumn } from 'typeorm';



@Entity('facturas_detalles')
@Unique(['id'])
@Unique(['id_factura'])
@Check('costo_asoc > 0')
export class FacturaDetalle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_factura: number;

  @Column({
    type: 'enum',
    enum: TipoFactura
  })
  tipo: TipoFactura;

  @Column({ length: 100 })
  descr_factura: string;

  @Column('decimal', { precision: 8, scale: 2 })
  costo_asoc: number;

  @Column('decimal', { precision: 10, scale: 2 })
  iva: number;

  @Column({
    type: 'enum',
    enum: TipoPago
  })
  medio_de_pago: TipoPago;

  @Column({ length: 100 })
  descr_pago: string;

  @ManyToOne(() => Factura, factura => factura.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_factura' })
  factura: Factura;
}


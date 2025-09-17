
import { Empleado } from "src/empleado/entities/empleado.entity";
import { Factura } from "src/factura/entities/factura.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity('ventas')
@Unique(['id'])
@Unique(['id_factura'])
export class Venta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_empleado: number;

  @Column()
  id_factura: number;

  @ManyToOne(() => Empleado, empleado => empleado.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;

  @ManyToOne(() => Factura, factura => factura.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_factura' })
  factura: Factura;
}

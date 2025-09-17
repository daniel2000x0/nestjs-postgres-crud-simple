import { Producto } from 'src/producto/entities/producto.entity';
import { Venta } from 'src/venta/entities/venta.entity';

import { Entity, PrimaryGeneratedColumn, Column, Unique, Check, ManyToOne, JoinColumn } from 'typeorm';



@Entity('ventas_productos')
@Unique(['id'])
@Check('cantidad > 0')
export class VentaProducto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_venta: number;

  @Column()
  id_producto: number;

  @Column()
  cantidad: number;

  @ManyToOne(() => Venta, venta => venta.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_venta' })
  venta: Venta;

  @ManyToOne(() => Producto, producto => producto.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_producto' })
  producto: Producto;
}


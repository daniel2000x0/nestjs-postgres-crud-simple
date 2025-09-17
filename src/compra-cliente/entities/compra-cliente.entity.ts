import { Cliente } from 'src/cliente/entities/cliente.entity';
import { Venta } from 'src/venta-producto/entities/venta.entity';

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Unique,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity('compras_clientes')
@Unique(['id'])
export class CompraCliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_venta: number;

  @Column()
  id_cliente: number;

  @ManyToOne(() => Venta, (venta) => venta.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_venta' })
  venta: Venta;

  @ManyToOne(() => Cliente, (cliente) => cliente.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_cliente' })
  cliente: Cliente;
}

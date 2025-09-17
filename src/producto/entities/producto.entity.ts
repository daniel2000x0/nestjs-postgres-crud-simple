import { Proveedor } from 'src/proveedor/entities/proveedor.entity';
import { Entity, PrimaryGeneratedColumn, Column, Unique, Check, ManyToOne, JoinColumn } from 'typeorm';


@Entity('productos')
@Unique(['id'])
@Unique(['codigo', 'nombre'])
@Unique(['codigo'])
@Check('peso > 0')
@Check('precio_unidad > 0')
@Check('stock > 0')
@Check(`nombre <> '' AND marca <> '' AND tipo <> '' AND grupo <> ''`)
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_proveedor: number;

  @Column({ length: 100 })
  codigo: string;

  @Column({ length: 600, nullable: true })
  imagen: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 60 })
  marca: string;

  @Column({ length: 60 })
  tipo: string;

  @Column({ length: 60 })
  grupo: string;

  @Column('decimal', { precision: 8, scale: 3 })
  peso: number;

  @Column('decimal', { precision: 8, scale: 3 })
  precio_unidad: number;

  @Column('smallint')
  stock: number;

  @ManyToOne(() => Proveedor, proveedor => proveedor.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_proveedor' })
  proveedor: Proveedor;
}

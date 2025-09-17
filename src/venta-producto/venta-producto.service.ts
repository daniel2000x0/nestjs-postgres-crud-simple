import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateVentaProductoDto } from './dto/create-venta-producto.dto';
import { UpdateVentaProductoDto } from './dto/update-venta-producto.dto';
import { VentaProducto } from './entities/venta-producto.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class VentaProductoService {
    constructor(
      @InjectRepository(VentaProducto) private readonly ventaRepository:Repository<VentaProducto>,
  ){}
  async create(createVentaProductoDto: CreateVentaProductoDto): Promise<VentaProducto>{

     const newVenta = this.ventaRepository.create(createVentaProductoDto);
     return await this.ventaRepository.save(newVenta);
  }

 async findAll(): Promise<VentaProducto[]> {
       return await this.ventaRepository.find();
  }

 async findOne(id: number):Promise<VentaProducto>{
   const ventaproducto =  await  this.findOne(id);
   if(!ventaproducto){
    throw  new  BadRequestException({message:'venta  not  found'});
   
   }
   return ventaproducto;
  }

  async update(id: number, updateVentaProductoDto: UpdateVentaProductoDto): Promise<VentaProducto> {
  
     const ventaproducto = await this.findOne(id);
    if (!ventaproducto) {
      throw new BadRequestException({ message: 'User not found' });
    }

    const updateventa = this.ventaRepository.merge(ventaproducto, updateVentaProductoDto);
    return await this.ventaRepository.save(updateventa);
  }

 async  remove(id: number): Promise <VentaProducto> {

    const venta= await this.findOne(id);
    if(!venta){
     throw  new BadRequestException({message:'Cliente  not  found'});
    }
    return await this.ventaRepository.remove(venta);
  }
}

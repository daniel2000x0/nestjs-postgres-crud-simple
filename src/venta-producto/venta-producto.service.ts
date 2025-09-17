import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateVentaProductoDto } from './dto/create-venta-producto.dto';
import { UpdateVentaProductoDto } from './dto/update-venta-producto.dto';
import { VentaProducto } from './entities/venta-producto.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class VentaProductoService {
    constructor(
      @InjectRepository(VentaProducto) private readonly ventapRepository:Repository<VentaProducto>,
  ){}
  async create(createVentaProductoDto: CreateVentaProductoDto): Promise<VentaProducto>{

     const newVenta = this.ventapRepository.create(createVentaProductoDto);
     return await this.ventapRepository.save(newVenta);
  }

 async findAll(): Promise<VentaProducto[]> {
       return await this.ventapRepository.find();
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

    const updateventa = this.ventapRepository.merge(ventaproducto, updateVentaProductoDto);
    return await this.ventapRepository.save(updateventa);
  }

 async  remove(id: number): Promise <VentaProducto> {

    const venta= await this.findOne(id);
    if(!venta){
     throw  new BadRequestException({message:'Cliente  not  found'});
    }
    return await this.ventapRepository.remove(venta);
  }
}

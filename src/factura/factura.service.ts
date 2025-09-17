import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Factura } from './entities/factura.entity';
import { Repository } from 'typeorm';


@Injectable()
export class FacturaService {
  constructor(@InjectRepository(Factura) private  readonly productoRepository:Repository<Factura>){}
 async  create(createFacturaDto: CreateFacturaDto): Promise<Factura> { 
  const  facturanew = await  this.productoRepository.create(createFacturaDto);
  return await this.productoRepository.save(facturanew);
  }

 async findAll(): Promise<Factura[]> {
 return await this.productoRepository.find();
  }

  async findOne(id: number): Promise <Factura>{
      const producto = await this.productoRepository.findOne({where:{id}});
      if(!producto){
        throw new BadRequestException({message:'factura not  found'});
      }
      return producto;
  }

async  update(id: number, updateFacturaDto: UpdateFacturaDto):Promise <Factura> {
  const   factura =   await  this.findOne(id);
  if(!factura){
    throw new BadRequestException({message:'factura not found'});
  }
  const  newfactura = await this.productoRepository.merge(factura,updateFacturaDto)
  return  await  this.productoRepository.save(newfactura);
  }

 async  remove(id: number): Promise<Factura> {
  const factura = await this.findOne(id);
  if(!factura){
     throw new  BadRequestException({message: 'factura not found'})
  }
    return  await this.productoRepository.remove(factura);
  }
}

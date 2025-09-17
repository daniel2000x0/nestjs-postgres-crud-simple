import { BadRequestException, Injectable } from '@nestjs/common';

import { UpdateFacturadetalleDto } from './dto/update-facturadetalle.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { FacturaDetalle } from './entities/facturadetalle.entity';
import { Repository } from 'typeorm';
import { CreateFacturaDetalleDto } from './dto/create-facturadetalle.dto';

@Injectable()
export class FacturadetalleService {
  constructor(@InjectRepository(FacturaDetalle) private readonly facturadRepository : Repository<FacturaDetalle>){}

async  create(createFacturadetalleDto: CreateFacturaDetalleDto): Promise<FacturaDetalle> {
    const facturanew =  await this.facturadRepository.create(createFacturadetalleDto);
    return await this.facturadRepository.save(facturanew);
  }

async  findAll(): Promise<FacturaDetalle[]>{
   return await this.facturadRepository.find();
  }

async  findOne(id: number): Promise<FacturaDetalle> {
   const  fact =  await this.facturadRepository.findOne({where:{id}});
   if(!fact){
     throw new BadRequestException({message:'factura  not found'})
   }
     return fact;

  }

 async  update(id: number, updateFacturadetalleDto: UpdateFacturadetalleDto) {
  const  factura = await this.findOne(id);
  if(!factura){
    throw  new BadRequestException({
      message:'factura  not found'
    });
  }
  const facturanew = await this.facturadRepository.merge(factura,updateFacturadetalleDto);
    return  await this.facturadRepository.save(facturanew);
  }

 async remove(id: number):Promise <FacturaDetalle>{
    const factura = await this.findOne(id);
    if(!factura){
      throw new BadRequestException({message:'factura removed'})
    }
    return await this.facturadRepository.remove(factura);
  }
}

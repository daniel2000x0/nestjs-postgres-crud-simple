import { BadRequestException, Injectable } from '@nestjs/common';

import { UpdateCompraClienteDto } from './dto/update-compra-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CompraCliente } from './entities/compra-cliente.entity';
import { Repository } from 'typeorm';
import { CreateCompraClienteDto } from './dto/create-compra-cliente.dto';

@Injectable()
export class CompraClienteService {
  constructor(
    @InjectRepository(CompraCliente)
    private readonly compraclienteRepository: Repository<CompraCliente>,
  ) {}

  async create(
    _createCompraClienteDto: CreateCompraClienteDto,
  ): Promise<CompraCliente> {
    const newcompra = this.compraclienteRepository.create(
      _createCompraClienteDto,
    );
    return this.compraclienteRepository.save(newcompra);
  }

  async findAll(): Promise<CompraCliente[]> {
    const compra = this.compraclienteRepository.find();
    return compra;
  }

  async findOne(id: number): Promise<CompraCliente> {
    const compra = await  this.compraclienteRepository.findOne({ where: { id } });
 
    if (!compra) {
           throw new BadRequestException({message:'product not  found'});
    }
    return compra;
  }

 async  update(id: number, _UpdateCompraClienteDto: UpdateCompraClienteDto): Promise<CompraCliente> {
   const   comprac  = await this.findOne(id);
   if(!comprac){
   throw  new   BadRequestException({message:'compra   not  founded'});
   }
   const compraup =  await this.compraclienteRepository.merge(comprac,_UpdateCompraClienteDto);
   return  await this.compraclienteRepository.save(compraup);
  }

 async  remove(id: number): Promise<CompraCliente> {
const  compra = await this.findOne(id);
if(!compra){
 throw new BadRequestException({message:'compra not found'});
}
return await this.compraclienteRepository.remove(compra);
  }
}

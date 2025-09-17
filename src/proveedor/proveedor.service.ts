import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProveedorDto } from './dto/create-proveedor.dto';
import { UpdateProveedorDto } from './dto/update-proveedor.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Proveedor } from './entities/proveedor.entity';
import { Repository } from 'typeorm';
import { prototype } from 'events';

@Injectable()
export class ProveedorService {
  constructor(@InjectRepository(Proveedor) private readonly proveedorRepository:Repository<Proveedor>,){

  }
  async create(createProveedorDto: CreateProveedorDto) : Promise<Proveedor>{
const proveedor= this.proveedorRepository.create(createProveedorDto);
return await this.proveedorRepository.save(proveedor);
  }

 async  findAll(): Promise<Proveedor[]> {
    return await this.proveedorRepository.find();
  }

 async findOne(id: number):Promise<Proveedor> {
     const proveedor = await this.proveedorRepository.findOne({ where: { id } });
    if (!proveedor) {
      throw new BadRequestException({ message: 'Proveedor not found' });
    }
    return proveedor;
  }

async  update(id: number, updateProveedorDto: UpdateProveedorDto):Promise<Proveedor> {
     const proovedor = await this.findOne(id);
    if (!proovedor) {
      throw new BadRequestException({ message: 'Proveedor not found' });
    }

    const updateProveedor = this.proveedorRepository.merge(proovedor, updateProveedorDto);
    return await this.proveedorRepository.save(updateProveedor);
  }

 async remove(id: number) {
  const proveedor = await this.findOne(id);
    if (!proveedor) {
      throw new BadRequestException({ message: 'User not found' });
    }
    return await this.proveedorRepository.remove(proveedor);
  }
}

import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Venta } from './entities/venta.entity';
import { Repository } from 'typeorm';
@Injectable()
export class VentaService {

   constructor(
    @InjectRepository(Venta)
    private readonly ventaRepository: Repository<Venta>,
  ) {}
  async create(createVentaDto: CreateVentaDto) : Promise<Venta> {
      const newventa = this.ventaRepository.create(createVentaDto);
    return await this.ventaRepository.save(newventa);
  }

 async findAll() : Promise<Venta[]>{
      return await this.ventaRepository.find();
  }

 async  findOne(id: number) : Promise<Venta>{
      const venta = await this.ventaRepository.findOne({ where: { id } });
    if (!venta) {
      throw new BadRequestException({ message: 'Venta not found' });
    }
    return venta;
  }

async   update(id: number, updateVentaDto: UpdateVentaDto) : Promise<Venta>{
    const venta= await this.findOne(id);
    if (!venta) {
      throw new BadRequestException({ message: 'User not found' });
    }

    const updateUser = this.ventaRepository.merge(venta, updateVentaDto);
    return await this.ventaRepository.save(updateUser);
  }

async  remove(id: number) : Promise<Venta>{
    const venta = await this.findOne(id);
    if (!venta) {
      throw new BadRequestException({ message: 'Venta not found' });
    }
    return await this.ventaRepository.remove(venta);
  }
}

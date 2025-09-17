import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Empleado } from './entities/empleado.entity';
import { Repository } from 'typeorm';
import { Producto } from 'src/producto/entities/producto.entity';
@Injectable()
export class EmpleadoService {
  constructor(@InjectRepository(Empleado) private readonly empleadoRepository: Repository<Empleado>
  ){

  }
 async  create(createEmpleadoDto: CreateEmpleadoDto) : Promise<Empleado> {
 const {nro_doc} = createEmpleadoDto;
 const existdoc =  await this.empleadoRepository.find({where:{nro_doc}});
 if(existdoc){
  throw new BadRequestException({message:'dni  exist'})
 }
 const   empleadonew = await this.empleadoRepository.create(createEmpleadoDto);
  return await   this.empleadoRepository.save(empleadonew);
  }

async  findAll(): Promise<Empleado[]> {
     return await this.empleadoRepository.find();

  }

 async findOne(id: number): Promise<Empleado> {
    const  empleado =  await this.empleadoRepository.findOne({where:{id}});
    if(!empleado){
      throw new BadRequestException({message:'product not  found'});
    }
    return empleado;
  }

 async  update(id: number, updateEmpleadoDto: UpdateEmpleadoDto): Promise<Empleado> {
  const empleadof = await this.findOne(id);
  if(!empleadof){
      throw new  BadRequestException({message:'empleado  not  founded'});
  }
  const empledoupdate = await this.empleadoRepository.merge(empleadof,updateEmpleadoDto);

  return await this.empleadoRepository.save(empleadof)
}

 async remove(id: number) : Promise<Empleado>{
     const  empleado = await this.findOne(id);
     if(!empleado){
      throw new BadRequestException({message:'empleado not  founded'})
     }
     return await this.empleadoRepository.remove(empleado);
  }
}

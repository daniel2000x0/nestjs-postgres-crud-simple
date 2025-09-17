import { BadRequestException,Injectable } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente) private readonly clientRepository:Repository<Cliente>,
){}
 async create(createClienteDto: CreateClienteDto) :Promise<Cliente>
 {
const { email } = createClienteDto;
 //check if email exist
    const existingUser = await this.clientRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new BadRequestException({ message: 'Email already exist' });
    }

    const newClien = this.clientRepository.create(createClienteDto);
    return await this.clientRepository.save(newClien);
  }

  async findAll():Promise<Cliente[]> {
    return await this.clientRepository.find();
  }

  async findOne(id: number):Promise<Cliente> {
   const cliente =  await  this.findOne(id);
   if(!cliente){
    throw  new  BadRequestException({message:'User  not  found'});
   
   }
   return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente>{
    const cliente = await this.findOne(id); 
if (!cliente) {
      throw new BadRequestException({ message: 'Client not found' });
    }
    const updateClient = this.clientRepository.merge(cliente,updateClienteDto);
    return await this.clientRepository.save(updateClient);
  }

  async remove(id: number) : Promise<Cliente>{
    const cliente = await this.findOne(id);
    if(!cliente){
     throw  new BadRequestException({message:'Cliente  not  found'});
    }
    return await this.clientRepository.remove(cliente);
  }
}

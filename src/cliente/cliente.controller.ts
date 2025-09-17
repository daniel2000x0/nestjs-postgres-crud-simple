import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Post()
  async create(@Body() createClienteDto: CreateClienteDto) {
    await this.clienteService.create(createClienteDto);
    return {message:'Cliente   created  Successfully'};
  }

  @Get()
  async findAll() {
    const cliente  =   await this.clienteService.findAll();
    return {
      success:true,
      cliente,
      message:'Cliente   read successfully',
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const  cliente =  await this.clienteService.findOne(+id);
    return {
      success: true,
      cliente,
      message: 'Cliente read successfully',
    };
  }

  @Patch(':id')
 async  update(@Param('id') id: string, @Body() updateClienteDto: UpdateClienteDto) {
     const data  =  await  this.clienteService.update(+id,updateClienteDto);
     return {
      success:true,
      data ,
      message:'Cliente updated successfully',
     };
  }

  @Delete(':id')
 async   remove(@Param('id') id: string) {
  await this.clienteService.remove(+id);
    return{
      success:true,
      message:'Cliente  deleted  successfully ',
    }
  }
}

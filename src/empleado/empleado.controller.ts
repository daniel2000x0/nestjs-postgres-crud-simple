import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EmpleadoService } from './empleado.service';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import e from 'express';

@Controller('empleado')
export class EmpleadoController {
  constructor(private readonly empleadoService: EmpleadoService) {}

  @Post()
  async create(@Body() createEmpleadoDto: CreateEmpleadoDto) {
    const empleado = await  this.empleadoService.create(createEmpleadoDto);
    return{
      success:true,
      empleado,
      Message:'empleado   creeated successfully'
    };
  }

  @Get()
  async findAll() {
  const empleado=  await this.empleadoService.findAll();
    return {
      success:true,
      empleado,
      message:'empleado read successfully'
    };
  }

  @Get(':id')
async   findOne(@Param('id') id: string) {
    const empleado =   await  this.empleadoService.findOne(+id);
    return {
      success:true,
      empleado,
      message:'empleado founded successfully'
    };
  }

  @Patch(':id')
 async  update(@Param('id') id: string, @Body() updateEmpleadoDto: UpdateEmpleadoDto) {
  const empleado =  await this.empleadoService.update(+id,updateEmpleadoDto);
  return {
    success:true,
    empleado,
    message:'empleado  updated successfully'
  }
  }

  @Delete(':id')
async  remove(@Param('id') id: string) {
    await this.empleadoService.remove(+id);
    return {
      success: true,
      message:'empleado  removed successfully'
    }
  }
}

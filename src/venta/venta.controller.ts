import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VentaService } from './venta.service';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import { Venta } from './entities/venta.entity';

@Controller('venta')
export class VentaController {
  constructor(private readonly ventaService: VentaService) {}

  @Post()
  async  create(@Body() createVentaDto: CreateVentaDto) {
    return this.ventaService.create(createVentaDto);
  }

  @Get()
async  findAll() {
   const user = await this.ventaService.findAll();
    return {
      success: true,
      user,
      message: 'venta read successfully',
    };
  }

  @Get(':id')
 async findOne(@Param('id') id: string) {
    const user = await this.ventaService.findOne(+id);
    return {
      success: true,
      user,
      message: 'venta read successfully',
    };
  }

  @Patch(':id')
 async  update(@Param('id') id: string, @Body() updateVentaDto: UpdateVentaDto) {
     const data = await this.ventaService.update(+id, updateVentaDto);
    return {
      success: true,
      data,
      message: 'venta updated successfully',
    };
  }

  @Delete(':id')
 async remove(@Param('id') id: string) {
 await this.ventaService.remove(+id);
    return {
      success: true,
      message: 'venta deleted successfully',
    };
  }
}

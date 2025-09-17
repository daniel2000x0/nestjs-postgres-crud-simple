import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VentaProductoService } from './venta-producto.service';
import { CreateVentaProductoDto } from './dto/create-venta-producto.dto';
import { UpdateVentaProductoDto } from './dto/update-venta-producto.dto';

@Controller('venta-producto')
export class VentaProductoController {
  constructor(private readonly ventaProductoService: VentaProductoService) {}

  @Post()
async   create(@Body() createVentaProductoDto: CreateVentaProductoDto) {
       await this.ventaProductoService.create(createVentaProductoDto);
    return { message: 'User created successfully' };
  }

  @Get()
  async findAll() {
    const user = await this.ventaProductoService.findAll();
    return {
      success: true,
      user,
      message: 'User read successfully',
    }; return this.ventaProductoService.findAll();
  }

  @Get(':id')
 async  findOne(@Param('id') id: string) {
  const user = await this.ventaProductoService.findOne(+id);
    return {
      success: true,
      user,
      message: 'User read successfully',
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateVentaProductoDto: UpdateVentaProductoDto) {
    const data = await this.ventaProductoService.update(+id, updateVentaProductoDto);
    return {
      success: true,
      data,
      message: 'User updated successfully',
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.ventaProductoService.remove(+id);
    return {
      success: true,
      message: 'Venta deleted successfully',
    };
  }
}

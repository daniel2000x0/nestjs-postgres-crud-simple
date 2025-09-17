import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FacturadetalleService } from './facturadetalle.service';

import { UpdateFacturadetalleDto } from './dto/update-facturadetalle.dto';
import { CreateFacturaDetalleDto } from './dto/create-facturadetalle.dto';

@Controller('facturadetalle')
export class FacturadetalleController {
  constructor(private readonly facturadetalleService: FacturadetalleService) {}

  @Post()
  async create(@Body() createFacturadetalleDto:CreateFacturaDetalleDto ) {
  const factura = this.facturadetalleService.create(createFacturadetalleDto);
    return {
      success:true,
      factura,
      message:'facturad  created successfully'
    };
  }

  @Get()
 async findAll() {
  const factura =  await this.facturadetalleService.findAll();
    return {
      success:true,
      factura,
      message:"factura  read  successfully"
    };
  }

  @Get(':id')
async  findOne(@Param('id') id: string) {
    const factura = await this.facturadetalleService.findOne(+id)
    return {
      success: true,
      factura,
      message: 'factura founded successfully'
    };
  }

  @Patch(':id')
 async update(@Param('id') id: string, @Body() updateFacturadetalleDto: UpdateFacturadetalleDto) {
    const data=  await this.facturadetalleService.update(+id, updateFacturadetalleDto);
    return{
      success: true,
      data,
      message:'factura  updated successfully'
    }
  }

  @Delete(':id')
 async  remove(@Param('id') id: string) {
  await this.facturadetalleService.remove(+id);
  return {
    success: true,
    message:'factd  removed'
  }
  }
}

import { Controller, Get, Post, Body, Patch, Param, Delete, BadRequestException } from '@nestjs/common';
import { FacturaService } from './factura.service';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';

@Controller('factura')
export class FacturaController {
  constructor(private readonly facturaService: FacturaService) {}

  @Post()
 async  create(@Body() createFacturaDto: CreateFacturaDto) {
    return this.facturaService.create(createFacturaDto);
  }

  @Get()
  async findAll() {
    const facturas =  await this.facturaService.findAll();

    return {
      success:true,
      facturas,
      message:'  fatura  read  successfully'
    };
  }

  @Get(':id')
 async findOne(@Param('id') id: string) {
  const factura =  await  this.facturaService.findOne(+id);
    return {
      success: true,
      factura,
      message:'factura  founded successfully'
    };
  }

  @Patch(':id')
 async  update(@Param('id') id: string, @Body() updateFacturaDto: UpdateFacturaDto) {
   const  factura =  await this.facturaService.update(+id,updateFacturaDto);
   return{
    success: true,
    factura,
    message:'  factura  updated'
   }

  }

  @Delete(':id')
 async remove(@Param('id') id: string) {
    await this.facturaService.remove(+id);

    return {
      success: true,
      message:'factura removed'
    };
  }
}

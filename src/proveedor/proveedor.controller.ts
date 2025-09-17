import { Controller, Get, Post, Body, Patch, Param, Delete, BadRequestException } from '@nestjs/common';
import { ProveedorService } from './proveedor.service';
import { CreateProveedorDto } from './dto/create-proveedor.dto';
import { UpdateProveedorDto } from './dto/update-proveedor.dto';

@Controller('proveedor')
export class ProveedorController {
  constructor(private readonly proveedorService: ProveedorService) {}

  @Post()
 async  create(@Body() createProveedorDto: CreateProveedorDto) {

   return this.proveedorService.create(createProveedorDto);
  }

  @Get()
async   findAll() {
      const proveedor = await this.proveedorService.findAll();
    return {
      success: true,
      proveedor,
      message: 'provedor read successfully',
    };
  }

  @Get(':id')
 async  findOne(@Param('id') id: number) {
  const proveedor = await this.proveedorService.findOne(+id);

    return {
      success: true,
      proveedor,
      message: 'proveedor read successfully',
    };
;
  }

  @Patch(':id')
async  update(@Param('id') id: string, @Body() updateProveedorDto: UpdateProveedorDto) {

     
   const data =  await this.proveedorService.update(+id,updateProveedorDto);
   return {
    success:true,
    data,
    message:'proovedor  updated  successfully'
   }
  }

  @Delete(':id')
 async remove(@Param('id') id: string) {
await this.proveedorService.remove(+id);
  return {
      success: true,
      message: 'venta deleted successfully',
    };
  }
}

import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Controller('producto')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Post()
 async create(@Body() createProductoDto: CreateProductoDto) {
  
    return await this.productoService.create(createProductoDto);
  }

  @Get()
  async findAll() {
    
    const producto =  await this.productoService.findAll()
    
    return{
success:true,
producto,
message:' product  read  successfully'

    }
    ;
  }

  @Get(':id')
 async findOne(@Param('id') id: string) {
    const   producto = await this.productoService.findOne(+id);
    return  {
      success: true,
      producto,
      message:'product  find  successfully'
    };
  }

  @Patch(':id')
 async update(@Param('id') id: string, @Body() updateProductoDto: UpdateProductoDto) {
    const producto =  await this.productoService.update(+id, updateProductoDto);
    return {
      success:true,
      producto, 
      message:'product updated uccessfully'
    }
  }

  @Delete(':id')
 async  remove(@Param('id') id: string) {
    await this.productoService.remove(+id);
  return {
    success: true,
    message:'product  removed  successfully'
  }
  }
}

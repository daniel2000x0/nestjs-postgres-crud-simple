import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CompraClienteService } from './compra-cliente.service';
import { CreateCompraClienteDto } from './dto/create-compra-cliente.dto';
import { UpdateCompraClienteDto } from './dto/update-compra-cliente.dto';

@Controller('compra-cliente')
export class CompraClienteController {
  constructor(private readonly compraClienteService: CompraClienteService) {}

  @Post()
  create(@Body() createCompraClienteDto: CreateCompraClienteDto) {
    return this.compraClienteService.create(createCompraClienteDto);
  }

  @Get()
  findAll() {
    return this.compraClienteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.compraClienteService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCompraClienteDto: UpdateCompraClienteDto) {
    return this.compraClienteService.update(+id, updateCompraClienteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.compraClienteService.remove(+id);
  }
}

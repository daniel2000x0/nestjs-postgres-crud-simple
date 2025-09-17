import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductoService {
  constructor(@InjectRepository(Producto) private readonly productoRepositorty :Repository<Producto>){}
 async  create(createProductoDto: CreateProductoDto): Promise <Producto>{
    const {codigo} = createProductoDto;
     const existingProducto =  await this.productoRepositorty.findOne({where:{codigo}});
     if(existingProducto)
{
throw new BadRequestException({message:"Codigo already  exist"})
} 
 const prodnew = await this.productoRepositorty.create(createProductoDto);
  
    return  await this.productoRepositorty.save(prodnew);
  }

 async  findAll(): Promise<Producto[]> {
    return await this.productoRepositorty.find();
  }

  async findOne(id: number): Promise<Producto> {
  const producto =  await this.productoRepositorty.findOne({where:{id}});
  if(!producto)
{
  throw new BadRequestException({message:'Producto not  found'});
}  
return producto;
}

 async  update(id: number, updateProductoDto: UpdateProductoDto): Promise<Producto> {


    const producto =  await this.findOne(id);
    if(!producto){
      throw new  BadRequestException({message : 'producto  not fount'});
    }
    const updateProducto = this.productoRepositorty.merge(producto, updateProductoDto);
    return  await this.productoRepositorty.save(updateProducto);

  }

 async  remove(id: number): Promise<Producto> {
   const producto = await this.findOne(id);
   if(!producto){
     throw new BadRequestException({message:'Product not  found'});

  }
  return  await  this.productoRepositorty.remove(producto)
}
}

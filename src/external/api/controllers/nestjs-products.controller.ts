import {
  Controller,
  Get,
  Post,
  Body,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { ProductDTO } from 'src/core/common/dtos/product.dto';
import { ProductController } from 'src/core/products/operation/controllers/product-controller';
import { IProductDataSource } from 'src/interfaces/product-datasource';
import { CreateProductDto } from '../dtos/create-product.dto';
import { IdGenerator } from 'src/interfaces/id-generator';
import { ICategoryDataSource } from 'src/interfaces/category-datasource';
import { ProductIdDTO } from 'src/core/common/dtos/product-id.dto';
@Controller('products')
export class NestJSProductsController {
  constructor(
    private readonly productDataSource: IProductDataSource,
    private readonly categoryDataSource: ICategoryDataSource,
    private readonly idGenerator: IdGenerator,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os produtos' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Retorna todos os produtos',
    type: [ProductDTO],
  })
  @ApiQuery({
    name: 'categoryId',
    required: false,
    description: 'ID da categoria para filtrar produtos',
  })
  async findAll(@Query('categoryId') categoryId?: string) {
    if (categoryId) {
      return await ProductController.findByCategory(
        categoryId,
        this.productDataSource,
      );
    }
    return await ProductController.findAll(this.productDataSource);
  }

  @Post()
  @ApiOperation({ summary: 'Criar um novo produto' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    type: ProductIdDTO,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Category not found',
  })
  async create(@Body() createProductDto: CreateProductDto) {
    return await ProductController.save(
      createProductDto,
      this.categoryDataSource,
      this.productDataSource,
      this.idGenerator,
    );
  }
}

import { Controller, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

@Controller('teste')
export class NestCategoriesController {

  @Get()
  @ApiOperation({ summary: 'Listar todos os testes' })
  // @ApiResponse({
  //   status: HttpStatus.OK,
  //   description: 'Retorna todas as categorias',
  //   type: [CategoryReadModel],
  // })
  findAll() {
    // return this.categoriesService.findAll();
    console.log('teste')
    return `teste`;
  }
}
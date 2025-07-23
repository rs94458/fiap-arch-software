import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CustomerDTO } from 'src/core/common/dtos/customer.dto';
import { CustomersController } from 'src/core/customers/operation/controllers/customers-controller';
import { ICustomerDataSource } from 'src/interfaces/customer-datasource';


@Controller('customers')
export class NestJSCustomerController {
  constructor(private readonly customersDatasource: ICustomerDataSource) {}
  
  @Get()
  @ApiOperation({ summary: 'Listar todos os clientes' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Retorna todas os clientes',
    type: [CustomerDTO]
  })  
  async findAll() {
      return await CustomersController.findAll(this.customersDatasource);
    }

    @Get(':cpf')
    @ApiOperation({summary: 'Busca o cliente pelo CPF'})
    @ApiResponse({
      status: HttpStatus.OK,
      description: 'Retorna um cliente',
      type: [CustomerDTO]
    })
  async findByCpf(@Param('cpf') cpf: string): Promise<CustomerDTO> {
    return await CustomersController.findByCpf(cpf, this.customersDatasource)
  }
}

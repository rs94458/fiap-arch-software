import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  HttpStatus,
  Query,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { OrdersController } from 'src/core/orders/operation/controllers/orders-controller';
import { CreateOrderDTO } from 'src/core/orders/usecases/commands/create-order.usecase';
import { UpdateOrderStatusDTO } from 'src/core/orders/usecases/commands/update-order-status.usecase';
import { GetOrdersQueryParams } from 'src/core/orders/usecases/queries/get-orders.query';
import { OrderStatusFilter, ORDER_STATUS_DESCRIPTIONS } from 'src/core/orders/enums/order-status-filter.enum';
import { GetOrdersQueryDto } from '../dtos/get-orders-query.dto';
import { IOrderDataSource } from 'src/interfaces/order-datasource';
import { IProductDataSource } from 'src/interfaces/product-datasource';
import { OrderFactory } from 'src/core/orders/entities/factories/orders.factory';

@Controller('orders')
export class NestJSOrdersController {
  constructor(
    private readonly orderDataSource: IOrderDataSource,
    private readonly productDataSource: IProductDataSource,
    private readonly orderFactory: OrderFactory,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo pedido' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Pedido criado com sucesso',
  })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['items'],
      properties: {
        customerId: { type: 'string' },
        items: {
          type: 'array',
          items: {
            type: 'object',
            required: ['productId', 'quantity'],
            properties: {
              productId: { type: 'string' },
              quantity: { type: 'number' },
            },
          },
        },
      },
    },
  })
  async create(@Body() createOrderDto: CreateOrderDTO) {
    try {
      return await OrdersController.create(
        createOrderDto,
        this.orderDataSource,
        this.productDataSource,
        this.orderFactory,
      );
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar pedido por ID' })
  @ApiParam({ name: 'id', description: 'ID do pedido' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Pedido encontrado',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Pedido não encontrado',
  })
  async findById(@Param('id') id: string) {
    try {
      return await OrdersController.findById(id, this.orderDataSource);
    } catch (error) {
      if (error.message === 'Order not found') {
        throw new NotFoundException('Pedido não encontrado');
      }
      throw new BadRequestException(error.message);
    }
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Atualizar status do pedido' })
  @ApiParam({ name: 'id', description: 'ID do pedido' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        newStatus: {
          type: 'string',
          enum: ['pending', 'received', 'preparing', 'ready', 'finished'],
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Status do pedido atualizado com sucesso',
  })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: { newStatus: 'pending' | 'received' | 'preparing' | 'ready' | 'finished' },
  ) {
    try {
      const updateOrderStatusDto: UpdateOrderStatusDTO = {
        orderId: id,
        newStatus: updateStatusDto.newStatus,
      };

      return await OrdersController.updateStatus(
        updateOrderStatusDto,
        this.orderDataSource,
      );
    } catch (error) {
      if (error.message === 'Order not found') {
        throw new NotFoundException('Pedido não encontrado');
      }
      throw new BadRequestException(error.message);
    }
  }

  @Get()
  @ApiOperation({ 
    summary: 'Listar pedidos por status',
    description: `
    Opções de status disponíveis:
    • received: ${ORDER_STATUS_DESCRIPTIONS[OrderStatusFilter.RECEIVED]}
    • preparing: ${ORDER_STATUS_DESCRIPTIONS[OrderStatusFilter.PREPARING]} 
    • ready: ${ORDER_STATUS_DESCRIPTIONS[OrderStatusFilter.READY]}
    • finished: ${ORDER_STATUS_DESCRIPTIONS[OrderStatusFilter.FINISHED]}
    • all: ${ORDER_STATUS_DESCRIPTIONS[OrderStatusFilter.ALL]} (padrão)
    `
  })
  @ApiQuery({
    name: 'status',
    enum: OrderStatusFilter,
    enumName: 'OrderStatusFilter',
    description: 'Filtro por status do pedido',
    required: false,
    example: OrderStatusFilter.PREPARING,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de pedidos filtrada por status',
  })
  async findAll(@Query('status') status?: OrderStatusFilter) {
    try {
      const params: GetOrdersQueryParams = { status: status || OrderStatusFilter.ALL };
      return await OrdersController.findAll(params, this.orderDataSource);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get('kitchen')
  @ApiOperation({ 
    summary: 'Listar pedidos para cozinha',
    description: 'Retorna pedidos com pagamento aprovado (em preparação) + pedidos sendo preparados'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Pedidos para cozinha (status: received + preparing)',
  })
  async findKitchenOrders() {
    try {
      return await OrdersController.findKitchenOrders(this.orderDataSource);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':id/payment-qrcode')
  @ApiOperation({ summary: 'Gerar QR Code para pagamento do pedido' })
  @ApiParam({ name: 'id', description: 'ID do pedido' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'QR Code para pagamento gerado',
  })
  async generatePaymentQRCode(@Param('id') id: string) {
    try {
      return await OrdersController.generatePaymentQRCode(id, this.orderDataSource);
    } catch (error) {
      if (error.message === 'Order not found') {
        throw new NotFoundException('Pedido não encontrado');
      }
      throw new BadRequestException(error.message);
    }
  }
}

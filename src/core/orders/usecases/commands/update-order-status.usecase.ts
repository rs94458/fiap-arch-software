import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';
import { OrderStatus } from '../../entities/order-status';

export interface UpdateOrderStatusDTO {
  orderId: string;
  newStatus: 'pending' | 'received' | 'preparing' | 'ready' | 'finished';
}

export class UpdateOrderStatusUseCase {
  static async execute(
    updateOrderStatusDto: UpdateOrderStatusDTO,
    orderGateway: OrderGateway,
  ): Promise<Order> {
    
    // Buscar ordem existente
    const existingOrder = await orderGateway.findById(updateOrderStatusDto.orderId);
    if (!existingOrder) {
      throw new Error('Order not found');
    }

    // Atualizar status
    existingOrder.status = new OrderStatus(updateOrderStatusDto.newStatus);

    // Salvar ordem atualizada
    return await orderGateway.save(existingOrder);
  }
}

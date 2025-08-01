import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';

export class GetOrdersByStatusQuery {
  static async execute(
    status: 'pending' | 'received' | 'preparing' | 'ready' | 'finished',
    orderGateway: OrderGateway,
  ): Promise<Order[]> {
    // Por enquanto, como a interface não tem findByStatus,
    // vamos simular retornando array vazio
    // TODO: Expandir IOrderDataSource para incluir findByStatus
    return [];
  }
}

import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';

export class GetKitchenOrdersQuery {
  static async execute(
    orderGateway: OrderGateway,
  ): Promise<Order[]> {
    // Kitchen orders são pedidos que estão em preparação (status 'received' e 'preparing')
    // Seguindo a lógica definida:
    // - 'received': pedidos que tiveram pagamento aprovado
    // - 'preparing': pedidos que estão sendo preparados
    
    const receivedOrders = await orderGateway.findByStatus('received');
    const preparingOrders = await orderGateway.findByStatus('preparing');
    
    // Combinar ambos os arrays e ordenar por data de criação se necessário
    return [...receivedOrders, ...preparingOrders];
  }
}

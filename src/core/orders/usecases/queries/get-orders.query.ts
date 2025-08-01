import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';
import { OrderStatusFilter } from '../../enums/order-status-filter.enum';

export interface GetOrdersQueryParams {
  status?: OrderStatusFilter;
}

export class GetOrdersQuery {
  static async execute(
    params: GetOrdersQueryParams,
    orderGateway: OrderGateway,
  ): Promise<Order[]> {
    
    const requestedStatus = params.status || OrderStatusFilter.ALL;
    
    switch (requestedStatus) {
      case OrderStatusFilter.RECEIVED:
        // Recebido: trazer todos os Pedidos Criados (status 'pending')
        return await orderGateway.findByStatus('pending');
        
      case OrderStatusFilter.PREPARING:
        // Em preparação: trazer os Pedidos que o pagamento foi aprovado (status 'received')
        return await orderGateway.findByStatus('received');
        
      case OrderStatusFilter.READY:
        // Pronto: trazer os Pedidos cujo status foi alterado para 'preparing'
        return await orderGateway.findByStatus('preparing');
        
      case OrderStatusFilter.FINISHED:
        // Finalizado: trazer os Pedidos cujo status foi alterado para 'ready'
        return await orderGateway.findByStatus('ready');
        
      case OrderStatusFilter.ALL:
        // Todos: trazer todos os pedidos com seus devidos status
        return await orderGateway.findAll();
        
      default:
        return await orderGateway.findAll();
    }
  }
}

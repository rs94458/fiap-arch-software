import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';

export class GetKitchenOrdersQuery {
  static async execute(
    orderGateway: OrderGateway,
  ): Promise<Order[]> {
    // Kitchen orders conforme documentação:
    // Prioridade: ready > preparing > received
    // Em cada status, ordenar do mais antigo para o mais novo
    // Exclui status finished e pending
    
    const readyOrders = await orderGateway.findByStatus('ready');
    const preparingOrders = await orderGateway.findByStatus('preparing');
    const receivedOrders = await orderGateway.findByStatus('received');
    
    // Retornar na ordem de prioridade: ready primeiro, depois preparing, depois received
    return [...readyOrders, ...preparingOrders, ...receivedOrders];
  }
}

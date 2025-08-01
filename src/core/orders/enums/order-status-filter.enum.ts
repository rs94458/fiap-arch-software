export enum OrderStatusFilter {
  RECEIVED = 'received',
  PREPARING = 'preparing', 
  READY = 'ready',
  FINISHED = 'finished',
  ALL = 'all'
}

export const ORDER_STATUS_DESCRIPTIONS = {
  [OrderStatusFilter.RECEIVED]: 'Pedidos Criados (aguardando pagamento)',
  [OrderStatusFilter.PREPARING]: 'Pedidos com pagamento aprovado (em preparação)',
  [OrderStatusFilter.READY]: 'Pedidos prontos para entrega',
  [OrderStatusFilter.FINISHED]: 'Pedidos finalizados/entregues',
  [OrderStatusFilter.ALL]: 'Todos os pedidos'
};

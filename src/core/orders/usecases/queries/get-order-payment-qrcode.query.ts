import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';

export interface PaymentQRCodeResponse {
  qrCode: string;
  amount: number;
}

export class GetOrderPaymentQRCodeQuery {
  static async execute(
    orderId: string,
    orderGateway: OrderGateway,
  ): Promise<PaymentQRCodeResponse> {
    
    // Buscar pedido
    const order = await orderGateway.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    // Verificar se pedido pode receber pagamento - QR Code só pode ser gerado para pedidos 'pending'
    if (order.status.value !== 'pending') {
      throw new Error(`Cannot generate QR Code for order with status '${order.status.value}'. QR Code can only be generated for orders with status 'pending'.`);
    }

    // TODO: Integrar com gateway de pagamento (MercadoPago, etc.)
    // Por enquanto, simular geração de QR code apenas
    // O pagamento será processado via webhook quando o cliente efetuar o pagamento
    
    const qrCodeData = {
      qrCode: `00020126580014br.gov.bcb.pix0136${orderId}0208${order.total}5204000053039865406${order.total}5802BR6014TECH-CHALLENGE62070503***6304`,
      amount: order.total,
    };

    console.log(`QR Code gerado para pedido ${orderId}. Aguardando pagamento via webhook.`);
    
    return qrCodeData;
  }
}

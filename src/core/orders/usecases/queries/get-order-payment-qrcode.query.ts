import { Order } from '../../entities/order';
import { OrderGateway } from '../../operation/gateways/orders-gateway';

export interface PaymentQRCodeResponse {
  qrCode: string;
  paymentId: string;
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

    // Verificar se pedido pode receber pagamento
    if (order.status.value !== 'pending') {
      throw new Error('Order cannot receive payment in current status');
    }

    // TODO: Integrar com gateway de pagamento (MercadoPago, etc.)
    // Por enquanto, simular geração de QR code
    
    const mockQRCode = {
      qrCode: `00020126580014br.gov.bcb.pix0136${orderId}0208${order.total}5204000053039865406${order.total}5802BR6014TECH-CHALLENGE62070503***6304`,
      paymentId: `PAY_${orderId}_${Date.now()}`,
      amount: order.total,
    };

    console.log(`QR Code gerado para pedido ${orderId}: ${mockQRCode.qrCode}`);
    
    return mockQRCode;
  }
}

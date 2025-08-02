import { Controller, Post, Body, Query, HttpStatus, BadRequestException, Param } from '@nestjs/common';
import { ApiExcludeEndpoint, ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaymentReceivedEventHandler, PaymentReceivedEventData } from '../../../core/orders/usecases/events/payment-received.handler';
import { IOrderDataSource } from '../../../interfaces/order-datasource';
import { OrderGateway } from '../../../core/orders/operation/gateways/orders-gateway';
import { MercadoPagoService } from '../../providers/mercadopago.service';

@Controller('webhook')
@ApiTags('Webhook')
export class NestJSWebhookController {
  constructor(
    private readonly orderDataSource: IOrderDataSource,
    private readonly mercadoPagoService: MercadoPagoService,
  ) {}

  @Post('mercadopago')
  @ApiOperation({ 
    summary: 'Webhook do Mercado Pago',
    description: 'Recebe notificações de pagamento do Mercado Pago e processa a confirmação do pagamento do pedido.'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Pagamento processado com sucesso',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Erro no processamento do pagamento',
  })
  async handleMercadoPagoWebhook(@Body() payload: any, @Query() query: any) {
    try {
      console.log('Webhook Mercado Pago recebido:', { payload, query });

      // Verificar se é um evento de pagamento
      if (payload.type !== 'payment' || !payload.data || !payload.data.id) {
        console.log('Evento ignorado - não é um pagamento válido');
        return { status: 'ignored' };
      }

      // Simular processamento de pagamento aprovado
      // Em uma implementação real, você consultaria a API do Mercado Pago
      // para verificar o status do pagamento usando payload.data.id
      
      // Processar pagamento através do serviço do Mercado Pago
      const paymentData = await this.mercadoPagoService.getPaymentInfo(payload.data.id);
      
      if (paymentData.status === 'approved') {
        const eventData: PaymentReceivedEventData = {
          transactionCode: paymentData.id,
          orderId: paymentData.external_reference, // ID do pedido vem do external_reference
          paidAt: new Date(paymentData.date_approved),
          amountPaid: paymentData.transaction_amount,
        };

        const orderGateway = new OrderGateway(this.orderDataSource);
        await PaymentReceivedEventHandler.handle(eventData, orderGateway);

        console.log(`Pagamento processado com sucesso para pedido ${paymentData.external_reference}`);
        return { status: 'processed', orderId: paymentData.external_reference };
      } else {
        console.log(`Pagamento rejeitado ou pendente: ${paymentData.status}`);
        return { status: 'ignored', reason: `Payment status: ${paymentData.status}` };
      }

    } catch (error) {
      console.error('Erro ao processar webhook:', error);
      throw new BadRequestException(`Erro no processamento: ${error.message}`);
    }
  }

  @Post('simulate-payment/:orderId')
  @ApiOperation({ 
    summary: 'Simular pagamento aprovado (apenas para testes)',
    description: 'Simula um pagamento aprovado para um pedido específico. Este endpoint é apenas para facilitar os testes de desenvolvimento.'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Pagamento simulado e processado com sucesso',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Erro no processamento do pagamento simulado',
  })
  async simulatePayment(@Param('orderId') orderId: string) {
    try {
      console.log(`Simulando pagamento para pedido ${orderId}`);

      const eventData: PaymentReceivedEventData = {
        transactionCode: `SIM_${Date.now()}`,
        orderId: orderId,
        paidAt: new Date(),
        amountPaid: 50.00, // Valor simulado
      };

      const orderGateway = new OrderGateway(this.orderDataSource);
      await PaymentReceivedEventHandler.handle(eventData, orderGateway);

      console.log(`Pagamento simulado processado com sucesso para pedido ${orderId}`);
      return { 
        status: 'payment_simulated', 
        orderId: orderId,
        transactionCode: eventData.transactionCode,
        message: 'Pagamento simulado processado com sucesso - status do pedido atualizado para "received"'
      };

    } catch (error) {
      console.error('Erro ao simular pagamento:', error);
      throw new BadRequestException(`Erro na simulação: ${error.message}`);
    }
  }

  // Simula a verificação do pagamento com a API do Mercado Pago
  // Em produção, isso seria uma chamada real à API do MP
  private async simulatePaymentVerification(paymentId: string) {
    // TODO: Implementar chamada real à API do Mercado Pago
    // const mpPayment = await mercadoPagoApi.getPayment(paymentId);
    
    // Para demonstração, retornar dados simulados
    // Em um cenário real, você extrairia o orderId dos metadata do pagamento
    return {
      status: 'approved', // approved, rejected, pending, cancelled
      transactionCode: paymentId,
      orderId: 'cd8fce34-5045-43f2-96ff-ab36b717bbad', // Seria obtido dos metadata
      amount: 50.00, // Seria obtido da API do MP
    };
  }
}

import { Module } from '@nestjs/common';
import { IdGenerator } from 'src/interfaces/id-generator';
import { UUIDGenerator } from './uuid-generator/uuid-generator';
import { OrderFactory } from 'src/core/orders/entities/factories/orders.factory';
import { MercadoPagoService } from './mercadopago.service';

@Module({
  providers: [
    {
      provide: IdGenerator,
      useClass: UUIDGenerator,
    },
    OrderFactory,
    MercadoPagoService,
  ],
  exports: [IdGenerator, OrderFactory, MercadoPagoService],
})
export class ProvidersModule {}

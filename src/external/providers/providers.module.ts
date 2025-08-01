import { Module } from '@nestjs/common';
import { IdGenerator } from 'src/interfaces/id-generator';
import { UUIDGenerator } from './uuid-generator/uuid-generator';
import { OrderFactory } from 'src/core/orders/entities/factories/orders.factory';

@Module({
  providers: [
    {
      provide: IdGenerator,
      useClass: UUIDGenerator,
    },
    OrderFactory,
  ],
  exports: [IdGenerator, OrderFactory],
})
export class ProvidersModule {}

import { Module } from '@nestjs/common';
import { NestCategoriesController } from './controllers/nest-categories-controller';
import { DatabaseModule } from 'src/interfaces/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [
    NestCategoriesController
  ],
})

export class ApiModule {}

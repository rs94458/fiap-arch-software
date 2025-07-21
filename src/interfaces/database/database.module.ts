import { Module } from '@nestjs/common';
import { OrmCategoryRepository } from '../database/orm/repositories/category.repository';
import { CategoryEntity } from 'src/categories/infrastructure/persistence/orm/entities/category.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryEntity])],
  providers: [
    {
      provide: 'CategoriesDataSource',
      useClass: OrmCategoryRepository
    },
  ],
  exports: [
    'CategoriesDataSource'
  ],
})
export class DatabaseModule {}

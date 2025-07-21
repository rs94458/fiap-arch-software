import { Injectable, NotFoundException } from '@nestjs/common';
import { In } from 'typeorm';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CategoryMapper } from '../mappers/category.mapper';
import { CategoryRepository } from 'src/categories/application/ports/categories.repository';
import { CategoryNotFoundException } from 'src/categories/domain/category.errors';
import { Category } from 'src/categories/domain/category';
import { CategoriesDataSource } from 'src/interfaces/categories-datasource';
import { CategoriesModel } from "../../../models/categories-model";
import { CategoryEntity } from '../entities/category.entity';


@Injectable()
export class OrmCategoryRepository implements CategoriesDataSource {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  async findAll(): Promise<CategoriesModel[]> {
    const categories = await this.categoryRepository.find();
    return categories.map(CategoryMapper.toDomain);
  }

  // async findById(id: string): Promise<CategoryReadModel> {
  //   const category = await this.categoryRepository.findOne({ where: { id } });
  //   if (!category) {
  //     throw new CategoryNotFoundException();
  //   }
  //   return CategoryMapper.toDomain(category);
  // }

  // async findManyByIds(ids: string[]): Promise<Category[]> {
  //   const categories = await this.categoryRepository.find({ where: { id: In(ids) } });
  //   return categories.map(CategoryMapper.toDomain);
  // }
} 
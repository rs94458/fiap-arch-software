import { NewProductDTO } from 'src/core/common/dtos/new-product.dto';
import { Product } from '../entities/product';
import { ProductGateway } from '../operation/gateways/product-gateway';
import { CategoryGateway } from 'src/core/categories/operation/gateways/categories-gateway';
import { ProductFactory } from '../entities/factories/product.factory';

export class ProductUseCase {
  static async findAll(ProductGateway: ProductGateway) {
    return await ProductGateway.findAll();
  }

  static async findByCategory(
    ProductGateway: ProductGateway,
    categoryId: string,
  ) {
    return await ProductGateway.findByCategory(categoryId);
  }

  static async save(
    product: NewProductDTO,
    categoryGateway: CategoryGateway,
    ProductGateway: ProductGateway,
    factory: ProductFactory,
  ) {
    const category = await categoryGateway.findById(product.categoryId);

    if (!category) {
      throw new Error('Category not found');
    }

    const newProduct = factory.create (
      product.name,
      product.description,
      product.price,
      product.categoryId,
      product.stock,
      product.image,
    );

    return await ProductGateway.save(newProduct);
  }
}

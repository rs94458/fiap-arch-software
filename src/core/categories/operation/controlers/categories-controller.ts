import { ICategoryDataSource } from "src/interfaces/category-datasource";
import { CategoryGateway } from "../gateways/categories-gateway";
import { ProdutoUseCase } from "../../usecases/produto-usecase";
import { CategoriesPresenter } from "../presenters/categories-presenter";

export class CategoriesController {
  static async findAll(dataSource: ICategoryDataSource) {
    const categoryGateway = new CategoryGateway(dataSource);

    const categories = await ProdutoUseCase.findAll(categoryGateway); 
    
    return CategoriesPresenter.toDTO(categories);
  }
}
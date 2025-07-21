import { CategoryGateway } from "../operation/gateways/categories-gateway";

export class ProdutoUseCase {
    static async findAll(categoryGateway: CategoryGateway) {
        return await categoryGateway.findAll();
    }
}
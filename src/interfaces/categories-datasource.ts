import { CategoriesModel } from "./models/categories-model";

export interface CategoriesDataSource {
    findAll(): Promise<CategoriesModel[] | null>;
}
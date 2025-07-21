export abstract class ICategoryDataSource {
    abstract findAll(): Promise<any>
}
import { ICustomerDataSource } from "src/interfaces/customer-datasource";
import { CustomersGateway } from "../gateways/customers-gateway";
import { CustomersPresenter } from "../presenters/customers-presenter";
import { CustomerUseCase } from "../../usecases/customers-usecase";
import { GetCustomerPresenter } from "../presenters/get-customer-presenter";

export class CustomersController {
    static async findAll(dataSource: ICustomerDataSource) {
        const customersGateway = new CustomersGateway(dataSource);

        const customers = await CustomerUseCase.findAll(customersGateway);

        return CustomersPresenter.toDTO(customers);
    }

    static async findByCpf(cpf: string, dataSource: ICustomerDataSource) {
        const customersGateway = new CustomersGateway(dataSource);

        const customer = await CustomerUseCase.findByCpf(cpf, customersGateway);

        return GetCustomerPresenter.toDTO(customer);

    }
}
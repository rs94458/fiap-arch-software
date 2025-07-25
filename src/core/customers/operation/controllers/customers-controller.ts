import { ICustomerDataSource } from "src/interfaces/customer-datasource";
import { CustomersGateway } from "../gateways/customers-gateway";
import { CustomersPresenter } from "../presenters/customers-presenter";
import { CustomerUseCase } from "../../usecases/customers-usecase";
import { GetCustomerPresenter } from "../presenters/get-customer-presenter";
import { CustomerIdPresenter } from "../presenters/customer-id-presenter";
import { NewCustomerDto } from "../../../common/dtos/new-customer.dto";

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

    static async save(customer: NewCustomerDto, dataSource: ICustomerDataSource) {
        const customerGateway = new CustomersGateway(dataSource);

        const customerSaved = await CustomerUseCase.save(customer, customerGateway);

        return CustomerIdPresenter.toDTO(customerSaved);
    }
}
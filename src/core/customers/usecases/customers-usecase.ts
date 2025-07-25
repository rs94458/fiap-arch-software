import { CustomersGateway } from "../operation/gateways/customers-gateway";
import { CustomerFactory } from "../entities/factories/customer.factory";
import { Customer } from "../entities/customer";
import { NewCustomerDto } from "../../common/dtos/new-customer.dto";

export class CustomerUseCase {
    static async findAll(customersGateway: CustomersGateway) {
        return await customersGateway.findAll();
    }

    static async findByCpf(cpf: string, CustomersGateway: CustomersGateway) {
        return await CustomersGateway.findByCpf(cpf);
    }

    static async save(customer: NewCustomerDto, customersGateway: CustomersGateway): Promise<Customer> {

        const factory = new CustomerFactory();
        const newCustomer = factory.create(
            customer.name,
            customer.email,
            customer.cpf
        );

        return await customersGateway.save(newCustomer);
    }
}
import { CustomersGateway } from "../operation/gateways/customers-gateway";

export class CustomerUseCase {
    static async findAll(customersGateway: CustomersGateway) {
        return await customersGateway.findAll();
    }

    static async findByCpf(cpf: string, CustomersGateway: CustomersGateway) {
        return await CustomersGateway.findByCpf(cpf);
    }
}
import { validateProfile } from '../../domain/customer'
import type { Customer } from '../../domain/customer'
import type { CustomerWriteRepository } from '../../domain/repositories/customer.repository'
import { Customer as CustomerAggregate } from '../../domain/aggregates/customer.aggregate'
import type { CreateCustomerPort, CreateCustomerCommand, CreateCustomerResult } from '../ports/inbound/create-customer.port'
import type { CustomerRepositoryPort } from '../ports/outbound/customer-repository.port'
import type { IdGeneratorPort } from '../ports/outbound/id-generator.port'

export class CreateCustomer {
  constructor(private readonly repository: CustomerWriteRepository) {}

  execute(input: unknown): Promise<Customer> {
    return this.repository.create(validateProfile(input, false))
  }
}

export class CreateCustomerUseCase implements CreateCustomerPort {
  constructor(
    private readonly repository: CustomerRepositoryPort,
    private readonly idGenerator: IdGeneratorPort,
  ) {}

  async execute(command: CreateCustomerCommand): Promise<CreateCustomerResult> {
    const customer = CustomerAggregate.create(this.idGenerator.generate(), command.name, command.email, command.document)
    if (await this.repository.findByEmail(customer.getEmail())) throw new Error('Customer already exists')
    if (await this.repository.findByDocument(customer.document)) throw new Error('Document already registered')
    await this.repository.save(customer)
    return { id: customer.id, name: customer.getName(), status: customer.getStatus() }
  }
}

import { CustomerNotFoundError, validateId } from '../../domain/customer'
import type { Customer } from '../../domain/customer'
import type { CustomerReadRepository } from '../../domain/repositories/customer.repository'
import { parseReadConsistency } from '../read-consistency'

export class GetCustomer {
  constructor(private readonly repository: CustomerReadRepository) {}

  async execute(id: string, readConsistency?: unknown): Promise<Customer> {
    validateId(id)
    const customer = await this.repository.findById(id, parseReadConsistency(readConsistency))
    if (!customer) throw new CustomerNotFoundError()
    return customer
  }
}

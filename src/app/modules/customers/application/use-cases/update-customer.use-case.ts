import { validateId, validateProfile } from '../../domain/customer'
import type { Customer } from '../../domain/customer'
import type { CustomerWriteRepository } from '../../domain/repositories/customer.repository'

export class UpdateCustomer {
  constructor(private readonly repository: CustomerWriteRepository) {}

  execute(id: string, input: unknown): Promise<Customer> {
    validateId(id)
    return this.repository.update(id, validateProfile(input, true))
  }
}

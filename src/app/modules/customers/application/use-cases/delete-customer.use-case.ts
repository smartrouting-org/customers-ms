import { validateId } from '../../domain/customer'
import type { CustomerWriteRepository } from '../../domain/repositories/customer.repository'

export class DeleteCustomer {
  constructor(private readonly repository: CustomerWriteRepository) {}

  execute(id: string): Promise<void> {
    validateId(id)
    return this.repository.delete(id)
  }
}

import type { Customer, CustomerChanges, CustomerConsistency, CustomerProfile } from '../customer'

export const CUSTOMER_WRITE_REPOSITORY = Symbol('CUSTOMER_WRITE_REPOSITORY')
export const CUSTOMER_READ_REPOSITORY = Symbol('CUSTOMER_READ_REPOSITORY')

export interface CustomerWriteRepository {
  create(profile: CustomerProfile): Promise<Customer>
  update(id: string, changes: CustomerChanges): Promise<Customer>
  delete(id: string): Promise<void>
}

export interface CustomerReadRepository {
  findById(id: string, consistency: CustomerConsistency): Promise<Customer | null>
  list(limit: number, offset: number, consistency: CustomerConsistency): Promise<Customer[]>
}

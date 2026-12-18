import { Customer } from '../../../domain/aggregates/customer.aggregate'

export interface CustomerRepositoryPort {
  save(customer: Customer): Promise<void>
  findById(id: string): Promise<Customer | null>
  findByEmail(email: string): Promise<Customer | null>
  findByDocument(document: string): Promise<Customer | null>
  update(customer: Customer): Promise<void>
}

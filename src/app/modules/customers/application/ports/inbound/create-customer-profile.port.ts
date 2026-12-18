import type { Customer } from '../../../domain/customer'
export const CREATECUSTOMER_PORT = Symbol('CREATECUSTOMER_PORT')
export interface CreateCustomerPort {
  execute(input: unknown): Promise<Customer>
}

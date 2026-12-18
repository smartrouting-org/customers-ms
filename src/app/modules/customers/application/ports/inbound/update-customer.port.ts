import type { Customer } from '../../../domain/customer'
export const UPDATECUSTOMER_PORT = Symbol('UPDATECUSTOMER_PORT')
export interface UpdateCustomerPort {
  execute(id: string, input: unknown): Promise<Customer>
}

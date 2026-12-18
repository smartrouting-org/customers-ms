import type { Customer } from '../../../domain/customer'
export const GETCUSTOMER_PORT = Symbol('GETCUSTOMER_PORT')
export interface GetCustomerPort {
  execute(id: string, consistency?: unknown): Promise<Customer>
}

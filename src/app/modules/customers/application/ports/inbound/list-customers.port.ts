import type { PaginationPage } from '@shared/nestjs'
import type { Customer } from '../../../domain/customer'
export const LISTCUSTOMERS_PORT = Symbol('LISTCUSTOMERS_PORT')
export interface ListCustomersPort {
  execute(limit?: unknown, offset?: unknown, consistency?: unknown): Promise<PaginationPage<Customer>>
}

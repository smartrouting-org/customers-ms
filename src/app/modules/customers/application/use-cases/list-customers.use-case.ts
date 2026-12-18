import { paginationPage, parsePageNumber, type PaginationPage } from '@shared/nestjs'
import type { Customer } from '../../domain/customer'
import type { CustomerReadRepository } from '../../domain/repositories/customer.repository'
import { parseReadConsistency } from '../read-consistency'

export class ListCustomers {
  constructor(private readonly repository: CustomerReadRepository) {}

  async execute(limitInput?: unknown, offsetInput?: unknown, readConsistency?: unknown): Promise<PaginationPage<Customer>> {
    const limit = parsePageNumber(limitInput, 20, 1, 100)
    const offset = parsePageNumber(offsetInput, 0, 0, 1000000)
    const items = await this.repository.list(limit, offset, parseReadConsistency(readConsistency))
    return paginationPage(items, limit, offset)
  }
}

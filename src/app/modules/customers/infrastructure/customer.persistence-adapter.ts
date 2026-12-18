import { Injectable } from '@nestjs/common'
import { PrismaReadService, PrismaWriteService } from '../../persistence/infrastructure/connections'
import { CustomerNotFoundError, CustomerValidationError } from '../domain/customer'
import type { Customer, CustomerChanges, CustomerConsistency, CustomerProfile } from '../domain/customer'
import type { CustomerReadRepository, CustomerWriteRepository } from '../domain/repositories/customer.repository'
import { translateCustomerError } from './persistence-errors'

const validId = (id: string) => /^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$/.test(id)

@Injectable()
export class CustomerPersistenceAdapter implements CustomerReadRepository, CustomerWriteRepository {
  constructor(
    private readonly write: PrismaWriteService,
    private readonly read: PrismaReadService,
  ) {}

  async create(profile: CustomerProfile): Promise<Customer> {
    const document = (profile as CustomerProfile & { document?: unknown }).document
    if (typeof document !== 'string' || !document.trim()) throw new CustomerValidationError('document es obligatorio')
    try {
      return await this.write.client.customer.create({ data: { ...profile, document: document.trim() } })
    } catch (error) {
      return translateCustomerError(error)
    }
  }
  async findById(id: string, consistency: CustomerConsistency): Promise<Customer | null> {
    if (!validId(id)) return null
    const client = consistency === 'primary' ? this.write.client : this.read.client
    return client.customer.findUnique({ where: { id } })
  }
  async list(limit: number, offset: number, consistency: CustomerConsistency): Promise<Customer[]> {
    const client = consistency === 'primary' ? this.write.client : this.read.client
    return client.customer.findMany({ take: limit, skip: offset, orderBy: { id: 'asc' } })
  }
  async update(id: string, changes: CustomerChanges): Promise<Customer> {
    if (!validId(id)) throw new CustomerNotFoundError()
    try {
      return await this.write.client.customer.update({ where: { id }, data: changes })
    } catch (error) {
      return translateCustomerError(error)
    }
  }
  async delete(id: string): Promise<void> {
    if (!validId(id)) throw new CustomerNotFoundError()
    try {
      await this.write.client.customer.delete({ where: { id } })
    } catch (error) {
      translateCustomerError(error)
    }
  }
}

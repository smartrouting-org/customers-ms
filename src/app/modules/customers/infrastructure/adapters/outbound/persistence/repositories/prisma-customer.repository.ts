import { Injectable } from '@nestjs/common'
import { PrismaWriteService } from '../../../../../../persistence/infrastructure/connections'
import { Customer } from '../../../../../domain/aggregates/customer.aggregate'
import { CustomerRepositoryPort } from '../../../../../application/ports/outbound/customer-repository.port'
import { CustomerPersistenceMapper } from '../mappers/customer-persistence.mapper'

@Injectable()
export class PrismaCustomerRepository implements CustomerRepositoryPort {
  constructor(private readonly connection: PrismaWriteService) {}

  async save(customer: Customer): Promise<void> {
    await this.connection.client.customer.create({
      data: CustomerPersistenceMapper.toPersistence(customer),
    })
  }

  async findById(id: string): Promise<Customer | null> {
    const record = await this.connection.client.customer.findUnique({ where: { id } })
    return record ? CustomerPersistenceMapper.toDomain(record) : null
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const record = await this.connection.client.customer.findUnique({ where: { email } })
    return record ? CustomerPersistenceMapper.toDomain(record) : null
  }

  async findByDocument(document: string): Promise<Customer | null> {
    const record = await this.connection.client.customer.findUnique({ where: { document } })
    return record ? CustomerPersistenceMapper.toDomain(record) : null
  }

  async update(customer: Customer): Promise<void> {
    await this.connection.client.customer.update({
      where: { id: customer.id },
      data: CustomerPersistenceMapper.toPersistence(customer),
    })
  }
}

import { Customer } from '../../../../../domain/aggregates/customer.aggregate'
import { CustomerStatus } from '../../../../../domain/enums/customer-status.enum'

export class CustomerPersistenceMapper {
  static toDomain(record: {
    id: string
    name: string
    email: string
    document: string
    status: keyof typeof CustomerStatus
    createdAt: Date
  }): Customer {
    return Customer.restore({
      id: record.id,
      name: record.name,
      email: record.email,
      document: record.document,
      status: CustomerStatus[record.status],
      createdAt: record.createdAt,
    })
  }

  static toPersistence(customer: Customer) {
    return {
      id: customer.id,
      name: customer.getName(),
      email: customer.getEmail(),
      document: customer.document,
      status: customer.getStatus(),
      createdAt: customer.createdAt,
    }
  }
}

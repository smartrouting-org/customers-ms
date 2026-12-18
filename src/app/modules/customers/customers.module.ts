import { Module } from '@nestjs/common'
import { CUSTOMERS_TOKENS } from './customers.tokens'
import { DatabaseModule } from '../../shared/infrastructure/database/database.module'
import { CreateCustomerUseCase } from './application/use-cases/create-customer.use-case'
import type { CustomerRepositoryPort } from './application/ports/outbound/customer-repository.port'
import type { IdGeneratorPort } from './application/ports/outbound/id-generator.port'
import { PrismaCustomerRepository } from './infrastructure/adapters/outbound/persistence/repositories/prisma-customer.repository'
import { UuidGeneratorAdapter } from './infrastructure/adapters/outbound/generators/uuid-generator.adapter'
import { CreateCustomerController } from './infrastructure/adapters/inbound/http/controllers/create-customer.controller'
import { GetCustomerController } from './infrastructure/adapters/inbound/http/controllers/get-customer.controller'
import { ListCustomersController } from './infrastructure/adapters/inbound/http/controllers/list-customer.controller'
import { UpdateCustomerController } from './infrastructure/adapters/inbound/http/controllers/update-customer.controller'
import { DeleteCustomerController } from './infrastructure/adapters/inbound/http/controllers/delete-customer.controller'
import { GetCustomer } from './application/use-cases/get-customer.use-case'
import { ListCustomers } from './application/use-cases/list-customers.use-case'
import { UpdateCustomer } from './application/use-cases/update-customer.use-case'
import { DeleteCustomer } from './application/use-cases/delete-customer.use-case'
import { CUSTOMER_READ_REPOSITORY, CUSTOMER_WRITE_REPOSITORY } from './domain/repositories/customer.repository'
import type { CustomerReadRepository, CustomerWriteRepository } from './domain/repositories/customer.repository'
import { GETCUSTOMER_PORT } from './application/ports/inbound/get-customer.port'
import { LISTCUSTOMERS_PORT } from './application/ports/inbound/list-customers.port'
import { UPDATECUSTOMER_PORT } from './application/ports/inbound/update-customer.port'
import { DELETECUSTOMER_PORT } from './application/ports/inbound/delete-customer.port'

@Module({
  imports: [DatabaseModule],
  controllers: [CreateCustomerController, GetCustomerController, ListCustomersController, UpdateCustomerController, DeleteCustomerController],
  providers: [
    { provide: CUSTOMERS_TOKENS.CUSTOMER_REPOSITORY, useClass: PrismaCustomerRepository },
    { provide: CUSTOMERS_TOKENS.ID_GENERATOR, useClass: UuidGeneratorAdapter },
    {
      provide: GETCUSTOMER_PORT,
      useFactory: (repository: CustomerReadRepository) => new GetCustomer(repository),
      inject: [CUSTOMER_READ_REPOSITORY],
    },
    {
      provide: LISTCUSTOMERS_PORT,
      useFactory: (repository: CustomerReadRepository) => new ListCustomers(repository),
      inject: [CUSTOMER_READ_REPOSITORY],
    },
    {
      provide: UPDATECUSTOMER_PORT,
      useFactory: (repository: CustomerWriteRepository) => new UpdateCustomer(repository),
      inject: [CUSTOMER_WRITE_REPOSITORY],
    },
    {
      provide: DELETECUSTOMER_PORT,
      useFactory: (repository: CustomerWriteRepository) => new DeleteCustomer(repository),
      inject: [CUSTOMER_WRITE_REPOSITORY],
    },
    {
      provide: CUSTOMERS_TOKENS.CREATE_CUSTOMER,
      useFactory: (repository: CustomerRepositoryPort, idGenerator: IdGeneratorPort) => new CreateCustomerUseCase(repository, idGenerator),
      inject: [CUSTOMERS_TOKENS.CUSTOMER_REPOSITORY, CUSTOMERS_TOKENS.ID_GENERATOR],
    },
  ],
  exports: [CUSTOMERS_TOKENS.CREATE_CUSTOMER],
})
export class CustomersModule {}

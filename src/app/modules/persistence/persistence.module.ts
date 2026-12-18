import { Module } from '@nestjs/common'
import { CUSTOMER_READ_REPOSITORY, CUSTOMER_WRITE_REPOSITORY } from '../customers/domain/repositories/customer.repository'
import { CustomerPersistenceAdapter } from '../customers/infrastructure/customer.persistence-adapter'
import { PrismaReadService, PrismaWriteService } from './infrastructure/connections'
import { ConnectionLifecycle } from './infrastructure/connection-lifecycle'

@Module({
  providers: [
    PrismaWriteService,
    PrismaReadService,
    ConnectionLifecycle,
    CustomerPersistenceAdapter,
    { provide: CUSTOMER_READ_REPOSITORY, useExisting: CustomerPersistenceAdapter },
    { provide: CUSTOMER_WRITE_REPOSITORY, useExisting: CustomerPersistenceAdapter },
  ],
  exports: [CUSTOMER_READ_REPOSITORY, CUSTOMER_WRITE_REPOSITORY, PrismaWriteService],
})
export class PersistenceModule {}

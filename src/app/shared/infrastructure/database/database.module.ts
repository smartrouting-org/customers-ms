import { Module } from '@nestjs/common'
import { PersistenceModule } from '../../../modules/persistence/persistence.module'

@Module({ imports: [PersistenceModule], exports: [PersistenceModule] })
export class DatabaseModule {}

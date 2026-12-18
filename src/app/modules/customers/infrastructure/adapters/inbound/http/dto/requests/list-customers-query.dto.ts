import { IsIn, IsOptional } from 'class-validator'
import { PaginationQueryDto } from '@shared/nestjs'
import type { CustomerConsistency } from '../../../../../../domain/customer'

export class ListCustomersQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsIn(['eventual', 'primary'])
  consistency?: CustomerConsistency
}

import { IsIn, IsOptional } from 'class-validator'
import type { CustomerConsistency } from '../../../../../../domain/customer'

export class GetCustomerQueryDto {
  @IsOptional()
  @IsIn(['eventual', 'primary'])
  consistency?: CustomerConsistency
}

import { Controller, UseFilters, Inject, Get, Param, Query } from '@nestjs/common'
import { GETCUSTOMER_PORT } from '../../../../../application/ports/inbound/get-customer.port'
import type { GetCustomerPort } from '../../../../../application/ports/inbound/get-customer.port'
import { CustomerExceptionFilter } from '../../../../../presentation/http/customer-exception.filter'
import { GetCustomerQueryDto } from '../dto/requests/get-customer-query.dto'

@Controller('customers')
@UseFilters(CustomerExceptionFilter)
export class GetCustomerController {
  constructor(@Inject(GETCUSTOMER_PORT) private readonly useCase: GetCustomerPort) {}
  @Get(':id')
  get(@Param('id') id: string, @Query() query: GetCustomerQueryDto) {
    return this.useCase.execute(id, query.consistency)
  }
}

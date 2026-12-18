import { Controller, UseFilters, Inject, Get, Query } from '@nestjs/common'
import { LISTCUSTOMERS_PORT } from '../../../../../application/ports/inbound/list-customers.port'
import type { ListCustomersPort } from '../../../../../application/ports/inbound/list-customers.port'
import { CustomerExceptionFilter } from '../../../../../presentation/http/customer-exception.filter'
import { ListCustomersQueryDto } from '../dto/requests/list-customers-query.dto'

@Controller('customers')
@UseFilters(CustomerExceptionFilter)
export class ListCustomersController {
  constructor(@Inject(LISTCUSTOMERS_PORT) private readonly useCase: ListCustomersPort) {}
  @Get()
  list(@Query() query: ListCustomersQueryDto) {
    return this.useCase.execute(query.limit, query.offset, query.consistency)
  }
}

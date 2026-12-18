import { Controller, UseFilters, Inject, Body, Param, Patch } from '@nestjs/common'
import { UPDATECUSTOMER_PORT } from '../../../../../application/ports/inbound/update-customer.port'
import type { UpdateCustomerPort } from '../../../../../application/ports/inbound/update-customer.port'
import { CustomerExceptionFilter } from '../../../../../presentation/http/customer-exception.filter'
import { UpdateCustomerDto } from '../dto/requests/update-customer.dto'

@Controller('customers')
@UseFilters(CustomerExceptionFilter)
export class UpdateCustomerController {
  constructor(@Inject(UPDATECUSTOMER_PORT) private readonly useCase: UpdateCustomerPort) {}
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateCustomerDto) {
    return this.useCase.execute(id, body)
  }
}

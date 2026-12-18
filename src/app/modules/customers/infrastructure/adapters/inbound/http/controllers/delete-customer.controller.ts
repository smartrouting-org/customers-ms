import { Controller, UseFilters, Inject, Delete, HttpCode, Param } from '@nestjs/common'
import { DELETECUSTOMER_PORT } from '../../../../../application/ports/inbound/delete-customer.port'
import type { DeleteCustomerPort } from '../../../../../application/ports/inbound/delete-customer.port'
import { CustomerExceptionFilter } from '../../../../../presentation/http/customer-exception.filter'

@Controller('customers')
@UseFilters(CustomerExceptionFilter)
export class DeleteCustomerController {
  constructor(@Inject(DELETECUSTOMER_PORT) private readonly useCase: DeleteCustomerPort) {}
  @Delete(':id')
  @HttpCode(204)
  async delete(@Param('id') id: string): Promise<void> {
    await this.useCase.execute(id)
  }
}

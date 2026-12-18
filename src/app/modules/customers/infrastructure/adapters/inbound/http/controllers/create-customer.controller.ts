import { Controller, Post, Body, Inject } from '@nestjs/common'
import type { CreateCustomerPort } from '../../../../../application/ports/inbound/create-customer.port'
import { CUSTOMERS_TOKENS } from '../../../../../customers.tokens'
import { CreateCustomerDto } from '../dto/requests/create-customer.dto'

@Controller('customers')
export class CreateCustomerController {
  constructor(
    @Inject(CUSTOMERS_TOKENS.CREATE_CUSTOMER)
    private readonly createCustomer: CreateCustomerPort,
  ) {}

  @Post()
  async create(@Body() dto: CreateCustomerDto) {
    return this.createCustomer.execute(dto)
  }
}

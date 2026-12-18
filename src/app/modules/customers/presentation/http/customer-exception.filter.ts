import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common'
import { PaginationValidationError } from '@shared/nestjs'
import { CustomerEmailConflictError, CustomerNotFoundError, CustomerValidationError } from '../../domain/customer'
@Catch(CustomerValidationError, CustomerNotFoundError, CustomerEmailConflictError, PaginationValidationError)
export class CustomerExceptionFilter implements ExceptionFilter {
  catch(error: Error, host: ArgumentsHost): void {
    const status =
      error instanceof CustomerValidationError || error instanceof PaginationValidationError
        ? 400
        : error instanceof CustomerNotFoundError
          ? 404
          : 409
    host.switchToHttp().getResponse().status(status).send({ statusCode: status, message: error.message })
  }
}

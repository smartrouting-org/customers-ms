import { CustomerValidationError } from '../exceptions/customer-validation.error'

export class CustomerName {
  private constructor(public readonly value: string) {}

  static create(value: unknown): CustomerName {
    if (typeof value !== 'string' || !value.trim() || value.trim().length > 100) {
      throw new CustomerValidationError('name debe contener entre 1 y 100 caracteres')
    }
    return new CustomerName(value.trim())
  }

  equals(other: CustomerName): boolean {
    return this.value === other.value
  }
}

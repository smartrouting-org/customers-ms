import { CustomerValidationError } from '../exceptions/customer-validation.error'

export class CustomerId {
  private constructor(public readonly value: string) {}

  static create(value: unknown): CustomerId {
    if (typeof value !== 'string' || !value.trim() || value.length > 100) {
      throw new CustomerValidationError('id no es válido')
    }
    return new CustomerId(value)
  }

  equals(other: CustomerId): boolean {
    return this.value === other.value
  }
}

import { CustomerValidationError } from '../exceptions/customer-validation.error'

export class Email {
  private constructor(public readonly value: string) {}

  static create(value: string): Email {
    const normalized = value.trim().toLowerCase()
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (normalized.length > 254 || !regex.test(normalized)) {
      throw new CustomerValidationError('email no es válido')
    }

    return new Email(normalized)
  }

  equals(other: Email): boolean {
    return this.value === other.value
  }
}

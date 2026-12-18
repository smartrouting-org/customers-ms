import { Email } from '../value-objects/email.vo'
import { CustomerStatus } from '../enums/customer-status.enum'
import { CustomerValidationError } from '../exceptions/customer-validation.error'
import { CustomerName } from '../value-objects/customer-name.vo'
import { CustomerId } from '../value-objects/customer-id.vo'

export class Customer {
  private constructor(
    public readonly id: string,
    private name: string,
    private email: Email,
    public readonly document: string,
    private status: CustomerStatus,
    public readonly createdAt: Date,
  ) {}

  static create(id: string, name: string, email: string, document: string): Customer {
    if (!name.trim() || !document.trim()) {
      throw new Error('Invalid customer data')
    }
    CustomerId.create(id)
    const profile = Customer.normalizeProfile({ name, email }, false)
    return new Customer(id, profile.name, Email.create(profile.email), document.trim(), CustomerStatus.PENDING, new Date())
  }

  static normalizeProfile(input: unknown, partial: false): { name: string; email: string }
  static normalizeProfile(input: unknown, partial: true): { name?: string; email?: string }
  static normalizeProfile(input: unknown, partial: boolean): { name?: string; email?: string } {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new CustomerValidationError('Se requiere un objeto')
    const data = input as Record<string, unknown>
    if (Object.keys(data).some((key) => !['name', 'email'].includes(key))) throw new CustomerValidationError('Solo se permiten name y email')
    const changes: { name?: string; email?: string } = {}
    if ('name' in data || !partial) changes.name = CustomerName.create(data['name']).value
    if ('email' in data || !partial) {
      if (typeof data['email'] !== 'string') throw new CustomerValidationError('email es obligatorio')
      changes.email = Email.create(data['email']).value
    }
    if (!Object.keys(changes).length) throw new CustomerValidationError('Indica al menos un campo para actualizar')
    return changes
  }

  static restore(props: { id: string; name: string; email: string; document: string; status: CustomerStatus; createdAt: Date }): Customer {
    CustomerId.create(props.id)
    const profile = Customer.normalizeProfile({ name: props.name, email: props.email }, false)
    if (!(props.createdAt instanceof Date) || Number.isNaN(props.createdAt.getTime()))
      throw new CustomerValidationError('Fecha de customer no válida')
    if (!props.document.trim()) throw new CustomerValidationError('Documento no válido')
    return new Customer(props.id, profile.name, Email.create(profile.email), props.document.trim(), props.status, new Date(props.createdAt))
  }

  activate(): void {
    if (this.status !== CustomerStatus.PENDING && this.status !== CustomerStatus.INACTIVE) {
      throw new Error('Invalid customer status transition')
    }
    this.status = CustomerStatus.ACTIVE
  }

  suspend(): void {
    if (this.status !== CustomerStatus.ACTIVE) {
      throw new Error('Only active customers can be suspended')
    }
    this.status = CustomerStatus.SUSPENDED
  }

  updateEmail(email: string): void {
    this.email = Email.create(email)
  }

  getName(): string {
    return this.name
  }

  getEmail(): string {
    return this.email.value
  }

  getStatus(): CustomerStatus {
    return this.status
  }
}

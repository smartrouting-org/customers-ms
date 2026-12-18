import { Customer as CustomerAggregate } from './aggregates/customer.aggregate'
import { CustomerId } from './value-objects/customer-id.vo'
export interface Customer {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly createdAt: Date
  readonly updatedAt: Date
}
export { CustomerValidationError } from './exceptions/customer-validation.error'

export interface CustomerProfile {
  name: string
  email: string
}
export type CustomerChanges = Partial<CustomerProfile>
export type CustomerConsistency = 'eventual' | 'primary'
export interface CustomerPage {
  items: Customer[]
  limit: number
  offset: number
}
export class CustomerNotFoundError extends Error {
  constructor() {
    super('Usuario no encontrado')
  }
}
export class CustomerEmailConflictError extends Error {
  constructor() {
    super('El email ya está registrado')
  }
}

/** Se valida en aplicación para cualquier adapter de entrada, no solo HTTP. */
export function validateProfile(input: unknown, partial: false): CustomerProfile
export function validateProfile(input: unknown, partial: true): CustomerChanges
export function validateProfile(input: unknown, partial: boolean): CustomerChanges {
  return partial ? CustomerAggregate.normalizeProfile(input, true) : CustomerAggregate.normalizeProfile(input, false)
}

export function validateId(id: string): void {
  CustomerId.create(id)
}

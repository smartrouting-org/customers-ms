import { CustomerValidationError } from '../domain/customer'
import type { CustomerConsistency } from '../domain/customer'

export function parseReadConsistency(value: unknown): CustomerConsistency {
  if (value === undefined) return 'eventual'
  if (value !== 'primary' && value !== 'eventual') throw new CustomerValidationError('consistency debe ser primary o eventual')
  return value
}

import { CustomerEmailConflictError, CustomerNotFoundError } from '../domain/customer'

export function translateCustomerError(error: unknown): never {
  const failure = error as { code?: unknown; driverError?: { code?: unknown } } | null
  const code = failure?.driverError?.code ?? failure?.code
  if (['P2002', '23505', 'ER_DUP_ENTRY', 11000].includes(code as string | number)) throw new CustomerEmailConflictError()
  if (code === 'P2025') throw new CustomerNotFoundError()
  throw error
}

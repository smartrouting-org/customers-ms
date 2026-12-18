import { randomUUID } from 'node:crypto'
import type { IdGeneratorPort } from '../../../../application/ports/outbound/id-generator.port'

export class UuidGeneratorAdapter implements IdGeneratorPort {
  generate(): string {
    return randomUUID()
  }
}

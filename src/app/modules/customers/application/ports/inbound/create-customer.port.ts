export interface CreateCustomerCommand {
  name: string
  email: string
  document: string
}

export interface CreateCustomerResult {
  id: string
  name: string
  status: string
}

export interface CreateCustomerPort {
  execute(command: CreateCustomerCommand): Promise<CreateCustomerResult>
}

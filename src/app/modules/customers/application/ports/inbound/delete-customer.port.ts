export const DELETECUSTOMER_PORT = Symbol('DELETECUSTOMER_PORT')
export interface DeleteCustomerPort {
  execute(id: string): Promise<void>
}

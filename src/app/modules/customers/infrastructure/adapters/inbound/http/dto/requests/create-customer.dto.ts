import { IsString, IsEmail, IsNotEmpty, MaxLength } from 'class-validator'

export class CreateCustomerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string

  @IsEmail()
  @MaxLength(254)
  email!: string

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  document!: string
}

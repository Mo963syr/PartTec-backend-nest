import { IsEmail, IsNotEmpty, IsOptional, IsArray } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty()
  name: string;

  @IsOptional()
  companyName?: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  phoneNumber: string;

  @IsOptional()
  role?: string;

  @IsOptional()
  province?: string;

  @IsArray()
  @IsOptional()
  prands?: string[];
}

import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { CupsStatus } from '../entities/cups.entity';

export class CreateCupsDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEnum(CupsStatus)
  @IsOptional()
  estado?: CupsStatus;
}

export class UpdateCupsDto {
  @IsString()
  @IsOptional()
  codigo?: string;

  @IsString()
  @IsOptional()
  nombre?: string;

  @IsEnum(CupsStatus)
  @IsOptional()
  estado?: CupsStatus;
}

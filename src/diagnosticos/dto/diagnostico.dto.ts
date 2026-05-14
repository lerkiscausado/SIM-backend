import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DiagnosticoStatus } from '../entities/diagnostico.entity';

export class CreateDiagnosticoDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEnum(DiagnosticoStatus)
  @IsOptional()
  estado?: DiagnosticoStatus;
}

export class UpdateDiagnosticoDto {
  @IsString()
  @IsOptional()
  codigo?: string;

  @IsString()
  @IsOptional()
  nombre?: string;

  @IsEnum(DiagnosticoStatus)
  @IsOptional()
  estado?: DiagnosticoStatus;
}

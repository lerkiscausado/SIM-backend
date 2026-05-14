import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Diagnostico } from './entities/diagnostico.entity';
import { CreateDiagnosticoDto, UpdateDiagnosticoDto } from './dto/diagnostico.dto';

@Injectable()
export class DiagnosticosService {
  constructor(
    @InjectRepository(Diagnostico)
    private diagnosticosRepository: Repository<Diagnostico>,
  ) {}

  async create(createDiagnosticoDto: CreateDiagnosticoDto): Promise<Diagnostico> {
    const { codigo } = createDiagnosticoDto;
    const existing = await this.diagnosticosRepository.findOne({ where: { codigo } });
    if (existing) {
      throw new ConflictException(`El código de diagnóstico ${codigo} ya existe`);
    }
    const newDiagnostico = this.diagnosticosRepository.create(createDiagnosticoDto);
    return await this.diagnosticosRepository.save(newDiagnostico);
  }

  async findAll(): Promise<Diagnostico[]> {
    return await this.diagnosticosRepository.find();
  }

  async findOne(id: number): Promise<Diagnostico> {
    const diagnostico = await this.diagnosticosRepository.findOne({ where: { id } });
    if (!diagnostico) {
      throw new NotFoundException(`Diagnóstico con ID ${id} no encontrado`);
    }
    return diagnostico;
  }

  async update(id: number, updateDiagnosticoDto: UpdateDiagnosticoDto): Promise<Diagnostico> {
    const diagnostico = await this.findOne(id);
    const updated = Object.assign(diagnostico, updateDiagnosticoDto);
    return await this.diagnosticosRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const diagnostico = await this.findOne(id);
    await this.diagnosticosRepository.remove(diagnostico);
  }
}

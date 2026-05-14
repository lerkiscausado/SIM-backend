import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cups } from './entities/cups.entity';
import { CreateCupsDto, UpdateCupsDto } from './dto/cups.dto';

@Injectable()
export class CupsService {
  constructor(
    @InjectRepository(Cups)
    private cupsRepository: Repository<Cups>,
  ) {}

  async create(createCupsDto: CreateCupsDto): Promise<Cups> {
    const { codigo } = createCupsDto;
    const existing = await this.cupsRepository.findOne({ where: { codigo } });
    if (existing) {
      throw new ConflictException(`El código CUPS ${codigo} ya existe`);
    }
    const newCups = this.cupsRepository.create(createCupsDto);
    return await this.cupsRepository.save(newCups);
  }

  async findAll(): Promise<Cups[]> {
    return await this.cupsRepository.find();
  }

  async findOne(id: number): Promise<Cups> {
    const cups = await this.cupsRepository.findOne({ where: { id } });
    if (!cups) {
      throw new NotFoundException(`CUPS con ID ${id} no encontrado`);
    }
    return cups;
  }

  async update(id: number, updateCupsDto: UpdateCupsDto): Promise<Cups> {
    const cups = await this.findOne(id);
    const updated = Object.assign(cups, updateCupsDto);
    return await this.cupsRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const cups = await this.findOne(id);
    await this.cupsRepository.remove(cups);
  }
}

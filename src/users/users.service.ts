import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { password, correo, nickname, ...rest } = createUserDto;

    // Verificar si el usuario o correo ya existen
    const existingUser = await this.usersRepository.findOne({
      where: [{ correo }, { nickname }],
    });

    if (existingUser) {
      throw new ConflictException('El correo o el nickname ya están en uso');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = this.usersRepository.create({
      ...rest,
      correo,
      nickname,
      password: hashedPassword,
    });

    return await this.usersRepository.save(newUser);
  }

  async findOneByEmail(correo: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { correo },
      select: ['id', 'correo', 'password', 'rol', 'nombre', 'nickname'], // Incluimos password para la validación
    });
  }

  async findOneById(id: number): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { id } });
  }
}

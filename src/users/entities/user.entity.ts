import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum UserRole {
  ADMINISTRADOR = 'ADMINISTRADOR',
  ADMISION = 'ADMISION',
  ESPECIALISTA = 'ESPECIALISTA',
  FACTURACION = 'FACTURACION',
  ADMIN = 'ADMIN',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nickname: string;

  @Column({ unique: true })
  correo: string;

  @Column()
  phone: string;

  @Column()
  nombre: string;

  @Column({ select: false })
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.ADMISION,
  })
  rol: UserRole;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

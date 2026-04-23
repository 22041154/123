import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('usuarios')
export class Usuarios {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  usuario!: string;

  @Column()
  password!: string;

  @Column({ nullable: true })
  rol!: string;

  @Column({ nullable: true })
  departamento_id!: number;
}
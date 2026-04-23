import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('censos')
export class Censo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  departamento_id!: number; 

  @Column({ default: 1 })
  paso_actual!: number; 

  @Column({ type: 'jsonb', default: {} })
  datos!: any; 
}
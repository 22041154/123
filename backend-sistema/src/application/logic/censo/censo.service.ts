import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Censo } from '../../../infrastructure/bd/entities/censo.entity';

@Injectable()
export class CensoService {
  constructor(
    @InjectRepository(Censo)
    private censoRepository: Repository<Censo>,
  ) {}

  async guardarProgreso(deptoId: number, nuevosDatos: any, paso: number) {
    let censo = await this.censoRepository.findOne({ where: { departamento_id: deptoId } });

    if (!censo) {
      censo = this.censoRepository.create({
        departamento_id: deptoId,
        paso_actual: paso,
        datos: nuevosDatos
      });
    } else {
      censo.datos = { ...censo.datos, ...nuevosDatos };
      censo.paso_actual = paso;
    }

    return await this.censoRepository.save(censo);
  }

  async obtenerPorDepartamento(deptoId: number) {
    const censo = await this.censoRepository.findOne({ where: { departamento_id: deptoId } });
    if (!censo) throw new NotFoundException('Aún no hay datos para este departamento');
    return censo;
  }
}
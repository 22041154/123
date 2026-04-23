import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Usuarios } from '../../../infrastructure/bd/entities/usuarios.entity';
import { IniciarSesionDto } from '../../../dtos/request/auth/iniciar-sesion.dto';
import { RegistroUsuarioDto } from '../../../dtos/request/auth/registro-usuario.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuarios)
    private usuariosRepository: Repository<Usuarios>,
    private jwtService: JwtService,
  ) {}

  async login(dto: IniciarSesionDto) {
    const userDb = await this.usuariosRepository.findOne({ 
      where: { usuario: dto.usuario } 
    });

    if (!userDb || userDb.password !== dto.password) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }

    const payload = { 
      sub: userDb.id, 
      usuario: userDb.usuario,
      rol: userDb.rol,                         
      departamento_id: userDb.departamento_id  
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      mensaje: 'Bienvenido ' + userDb.usuario
    };
  }


  async registrar(dto: RegistroUsuarioDto, departamentoId: number) {
    const totalUsuarios = await this.usuariosRepository.count({
      where: { departamento_id: departamentoId }
    });

    if (totalUsuarios >= 5) {
      throw new BadRequestException('El departamento ya alcanzó el límite de 5 usuarios.');
    }

    const nuevoUsuario = this.usuariosRepository.create({
      ...dto,
      departamento_id: departamentoId
    });

    return await this.usuariosRepository.save(nuevoUsuario);
  }

  async obtenerUsuariosPorDepartamento(departamentoId: number) {
    return await this.usuariosRepository.find({
      where: { departamento_id: departamentoId },
      select: ['id', 'usuario', 'rol']
    });
  }
}
import { Controller, Post, Get, Body, Param, ParseIntPipe } from '@nestjs/common';
import { AuthService } from 'src/application/logic/auth/auth.service';
import { IniciarSesionDto } from 'src/dtos/request/auth/iniciar-sesion.dto';
import { RegistroUsuarioDto } from 'src/dtos/request/auth/registro-usuario.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() dto: IniciarSesionDto) {
    return this.authService.login(dto);
  }

  @Post('registrar/:deptoId')
  registrar(
    @Body() dto: RegistroUsuarioDto, 
    @Param('deptoId', ParseIntPipe) deptoId: number
  ) {
    return this.authService.registrar(dto, deptoId);
  }

  @Get('usuarios/:deptoId')
  obtenerUsuarios(@Param('deptoId', ParseIntPipe) deptoId: number) {
    return this.authService.obtenerUsuariosPorDepartamento(deptoId);
  }
}
import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class RegistroUsuarioDto {
  @IsString({ message: 'El usuario debe ser texto' })
  @IsNotEmpty({ message: 'El usuario es obligatorio' })
  usuario!: string;

  @IsString({ message: 'La contraseña debe ser texto' })
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  password!: string;

  @IsString()
  @IsIn(['usuario'], { message: 'El rol de los invitados debe ser "usuario"' })
  rol: string = 'usuario';
}
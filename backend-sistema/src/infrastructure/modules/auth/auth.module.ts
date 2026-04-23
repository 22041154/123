import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { Usuarios } from '../../bd/entities/usuarios.entity';
import { AuthController } from '../../../application/controllers/auth/auth.controller';
import { AuthService } from '../../../application/logic/auth/auth.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuarios]),

    JwtModule.register({
      global: true, 
      secret: 'MI_PALABRA_SECRETA_SUPER_SEGURA_123', 
      signOptions: { expiresIn: '8h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
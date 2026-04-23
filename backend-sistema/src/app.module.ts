import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JwtModule } from '@nestjs/jwt';

import { Usuarios } from './infrastructure/bd/entities/usuarios.entity';
import { Departamentos } from './infrastructure/bd/entities/departamentos.entity';
import { Censo } from './infrastructure/bd/entities/censo.entity'; 

import { AuthController } from './application/controllers/auth/auth.controller';
import { AuthService } from './application/logic/auth/auth.service';

import { CensoController } from './application/controllers/censo.controller'; 
import { CensoService } from './application/logic/censo/censo.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'Estadisticatic',
      autoLoadEntities: true,
      synchronize: false,
   }),
    TypeOrmModule.forFeature([Usuarios, Departamentos, Censo]),
  
    JwtModule.register({
      global: true, 
      secret: 'MI_PALABRA_SECRETA_SUPER_SEGURA_123', 
      signOptions: { expiresIn: '8h' },
    }),
  ],
  controllers: [
    AppController, 
    AuthController, 
    CensoController 
  ],
  providers: [
    AppService, 
    AuthService, 
    CensoService 
  ],
})
export class AppModule {}

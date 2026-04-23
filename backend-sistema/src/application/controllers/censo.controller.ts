import { Controller, Post, Body } from '@nestjs/common';
import { CensoService } from '../logic/censo/censo.service';

@Controller('censo')
export class CensoController {
  constructor(private censoService: CensoService) {}

  @Post('progreso')
  guardarProgreso(@Body() body: { departamentoId: number, paso: number, datos: any }) {
    return this.censoService.guardarProgreso(body.departamentoId, body.datos, body.paso);
  }
}
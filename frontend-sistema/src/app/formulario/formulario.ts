import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; 
import { MenuComponent } from '../menu/menu';
import { CensoService } from '../censo/censo.service';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MenuComponent],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class FormularioComponent implements OnInit {
  pasoActual: number = 1; 
  censoCompleto: any = {}; 
  miDeptoId!: number; 

  paso1Form: FormGroup;
  paso2Form: FormGroup;
  paso3Form: FormGroup;
  paso4Form: FormGroup;
  paso5Form: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private censoService: CensoService,
    private router: Router
  ) {
    this.paso1Form = this.fb.group({
      enOperacion: ['', [Validators.required, Validators.min(0)]],
      enReparacion: ['', [Validators.required, Validators.min(0)]],
      guardadas: ['', [Validators.required, Validators.min(0)]]
    });

    this.paso2Form = this.fb.group({
      usoEducativo: ['', [Validators.required, Validators.min(0)]],
      usoDocente: ['', [Validators.required, Validators.min(0)]],
      usoAdministrativo: ['', [Validators.required, Validators.min(0)]],
      redEducativo: ['', [Validators.required, Validators.min(0)]],
      redDocente: ['', [Validators.required, Validators.min(0)]],
      redAdministrativo: ['', [Validators.required, Validators.min(0)]]
    });

    this.paso3Form = this.fb.group({
      tipoEscritorio: ['', [Validators.required, Validators.min(0)]],
      tipoPortatil: ['', [Validators.required, Validators.min(0)]],
      tipoTerminal: ['', [Validators.required, Validators.min(0)]],
      ram1a4: ['', [Validators.required, Validators.min(0)]],
      ram4a16: ['', [Validators.required, Validators.min(0)]],
      ram16mas: ['', [Validators.required, Validators.min(0)]],
      soWindows: ['', [Validators.required, Validators.min(0)]],
      soMac: ['', [Validators.required, Validators.min(0)]],
      soLinux: ['', [Validators.required, Validators.min(0)]],
      dd128: ['', [Validators.required, Validators.min(0)]],
      dd129a500: ['', [Validators.required, Validators.min(0)]],
      dd500mas: ['', [Validators.required, Validators.min(0)]],
      ant2menos: ['', [Validators.required, Validators.min(0)]],
      ant3a4: ['', [Validators.required, Validators.min(0)]],
      ant5mas: ['', [Validators.required, Validators.min(0)]]
    });

    this.paso4Form = this.fb.group({
      adqRentada: ['', [Validators.required, Validators.min(0)]],
      adqComprada: ['', [Validators.required, Validators.min(0)]],
      adqPrestamo: ['', [Validators.required, Validators.min(0)]],
      adqDonada: ['', [Validators.required, Validators.min(0)]],
      ubicacionAula: ['', [Validators.required, Validators.min(0)]],
      lanConInternet: ['', [Validators.required, Validators.min(0)]],
      lanSinInternet: ['', [Validators.required, Validators.min(0)]],
      medioConexion: ['', Validators.required],
      velocidadConexion: ['', Validators.required]
    });

    this.paso5Form = this.fb.group({
      tieneImpresora: [false],
      impresionGratuita: [false],
      tieneWifiPublico: [false],
      wifiAlumnos: [false],
      wifiDocentes: [false],
      wifiAdministrativos: [false],
      tieneServidores: [false],
      cantidadServidores: [''],
      servidoresHabilitados: ['']
    });
  }

  ngOnInit() {
    const token = localStorage.getItem('token');
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.miDeptoId = payload.departamento_id;
    }
  }

  get totalUso() { return (this.paso2Form.value.usoEducativo || 0) + (this.paso2Form.value.usoDocente || 0) + (this.paso2Form.value.usoAdministrativo || 0); }
  get totalRed() { return (this.paso2Form.value.redEducativo || 0) + (this.paso2Form.value.redDocente || 0) + (this.paso2Form.value.redAdministrativo || 0); }
  get totalEquipos() { return (this.paso3Form.value.tipoEscritorio || 0) + (this.paso3Form.value.tipoPortatil || 0) + (this.paso3Form.value.tipoTerminal || 0); }
  get totalRam() { return (this.paso3Form.value.ram1a4 || 0) + (this.paso3Form.value.ram4a16 || 0) + (this.paso3Form.value.ram16mas || 0); }
  get totalSO() { return (this.paso3Form.value.soWindows || 0) + (this.paso3Form.value.soMac || 0) + (this.paso3Form.value.soLinux || 0); }
  get totalDisco() { return (this.paso3Form.value.dd128 || 0) + (this.paso3Form.value.dd129a500 || 0) + (this.paso3Form.value.dd500mas || 0); }
  get totalAntiguedad() { return (this.paso3Form.value.ant2menos || 0) + (this.paso3Form.value.ant3a4 || 0) + (this.paso3Form.value.ant5mas || 0); }
  get totalAdquisicion() { return (this.paso4Form.value.adqRentada || 0) + (this.paso4Form.value.adqComprada || 0) + (this.paso4Form.value.adqPrestamo || 0) + (this.paso4Form.value.adqDonada || 0); }

  guardarPaso1() { if (this.paso1Form.valid) this.censoService.guardarAvance(this.miDeptoId, 2, { paso1: this.paso1Form.value }).subscribe(() => this.pasoActual = 2); }
  guardarPaso2() { if (this.paso2Form.valid) this.censoService.guardarAvance(this.miDeptoId, 3, { paso2: this.paso2Form.value }).subscribe(() => this.pasoActual = 3); }
  guardarPaso3() { if (this.paso3Form.valid) this.censoService.guardarAvance(this.miDeptoId, 4, { paso3: this.paso3Form.value }).subscribe(() => this.pasoActual = 4); }
  guardarPaso4() { if (this.paso4Form.valid) this.censoService.guardarAvance(this.miDeptoId, 5, { paso4: this.paso4Form.value }).subscribe(() => this.pasoActual = 5); }

  guardarPaso5() {
    if (this.paso5Form.valid) {
      this.censoService.guardarAvance(this.miDeptoId, 5, { paso5: this.paso5Form.value }).subscribe(() => {
        this.pasoActual = 6; 
      });
    }
  }

  imprimirReporte() {
    window.print(); 
  }

  finalizarCenso() {
    alert('¡CENSO COMPLETADO! La información se ha guardado correctamente. Muchas gracias por su participación.');
    this.router.navigate(['/login']);
  }

  regresar() { 
    if (this.pasoActual > 1 && this.pasoActual < 6) {
      this.pasoActual--; 
    }
  }
  
  salirFormulario() { 
    this.router.navigate(['/login']); 
  }
}
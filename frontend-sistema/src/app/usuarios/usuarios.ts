import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../auth'; 
import { CommonModule } from '@angular/common';
import { MenuComponent } from '../menu/menu';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MenuComponent],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosComponent implements OnInit {
  registroForm: FormGroup;
  listaUsuarios: any[] = [];
  miDeptoId: number = 1; 
  error: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.registroForm = this.fb.group({
      usuario: ['', Validators.required],
      password: ['', Validators.required],
      rol: ['usuario']
    });
  }

  ngOnInit() {
    this.cargarEquipo();
  }

  cargarEquipo() {
    this.authService.obtenerUsuariosDeMiDepto(this.miDeptoId).subscribe(res => {
      this.listaUsuarios = res;
    });
  }

  registrar() {
    if (this.registroForm.valid) {
      this.authService.registrarAuxiliar(this.registroForm.value, this.miDeptoId).subscribe({
        next: () => {
          alert('Usuario registrado con éxito');
          this.registroForm.reset({ rol: 'usuario' });
          this.cargarEquipo();
        },
        error: (err) => this.error = err.error.message
      });
    }
  }
}
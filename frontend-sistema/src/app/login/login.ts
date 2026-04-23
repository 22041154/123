import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router'; 
import { AuthService } from '../auth'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      usuario: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.mensajeError = '';
      
      const { usuario, password } = this.loginForm.value;
      
      this.authService.login(usuario, password).subscribe({
        next: (respuesta) => {
            localStorage.setItem('token', respuesta.access_token);
            
            const tokenPayload = JSON.parse(atob(respuesta.access_token.split('.')[1]));
            
            if (tokenPayload.rol === 'admin') {
              this.router.navigate(['/usuarios']); 
            } else {
              this.router.navigate(['/formulario']); 
            }
          },
        error: (err) => {
          if (err.status === 401) {
            this.mensajeError = 'Usuario o contraseña incorrectos';
          } else {
            this.mensajeError = 'Error de conexión con el servidor';
          }
        }
      });
    }
  }
}
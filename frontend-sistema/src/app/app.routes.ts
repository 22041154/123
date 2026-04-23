import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { UsuariosComponent } from './usuarios/usuarios';
import { FormularioComponent } from './formulario/formulario';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'formulario', component: FormularioComponent }
];
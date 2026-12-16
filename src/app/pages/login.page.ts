import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
  IonText,
} from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { MOCK_USERS, MockUser } from '../models/mock-users.data';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class LoginPage {
  username = '';
  password = '';
  errorMessage = '';
  usuariosPrueba: MockUser[] = MOCK_USERS;

  constructor(private authService: AuthService, private router: Router) {}

  usarCredencial(u: MockUser): void {
    this.username = u.username;
    this.password = u.password;
    this.errorMessage = '';
  }

  onLogin(): void {
    const cleanUser = this.username.trim();
    const cleanPass = this.password.trim();

    if (!cleanUser || !cleanPass) {
      this.errorMessage = 'Por favor, ingresa tu usuario y contraseña.';
      return;
    }

    const ok = this.authService.login(cleanUser, cleanPass);
    if (!ok) {
      this.errorMessage = 'Credenciales incorrectas. Intenta nuevamente.';
      return;
    }

    this.errorMessage = '';
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }
}
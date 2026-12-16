import { Injectable } from '@angular/core';
import { MOCK_USERS } from '../models/mock-users.data';

const SESSION_TOKEN_KEY = 'monitoreo_auth_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  login(usuario: string, clave: string): boolean {
    const cleanUser = (usuario ?? '').trim();
    const cleanPass = (clave ?? '').trim();

    if (!cleanUser || !cleanPass) {
      return false;
    }

    const found = MOCK_USERS.find(
      (u) => u.username === cleanUser && u.password === cleanPass
    );

    if (!found) {
      return false;
    }

    const token = btoa(`${found.username}:${found.rol}:${Date.now()}`);
    sessionStorage.setItem(SESSION_TOKEN_KEY, token);
    return true;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return Boolean(sessionStorage.getItem(SESSION_TOKEN_KEY));
  }
}
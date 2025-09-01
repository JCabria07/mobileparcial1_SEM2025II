import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly STORAGE_KEY = 'user_auth';

  constructor() {}

  login(email: string, password: string): boolean {
    const storedUser = localStorage.getItem(this.STORAGE_KEY);

    if (!storedUser) {
      return false;
    }

    const parsedUser = JSON.parse(storedUser);
    const decryptedPassword = CryptoJS.AES.decrypt(parsedUser.password, 'secret_key')
      .toString(CryptoJS.enc.Utf8);

    if (parsedUser.email === email && decryptedPassword === password) {
      localStorage.setItem('isLoggedIn', 'true');
      return true;
    }

    return false;
  }

  register(data: { name: string; lastName: string; email: string; password: string; country: any }): void {
    const encryptedPass = CryptoJS.AES.encrypt(data.password, 'secret_key').toString();

    const user = {
      id: uuidv4(),
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      password: encryptedPass,
      country: data.country
    };

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  }

  logout(): void {
    localStorage.setItem('isLoggedIn', 'false');
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}

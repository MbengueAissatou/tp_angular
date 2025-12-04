import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private user: any = null; // utilisateur connecté

  // Récupérer tous les utilisateurs enregistrés depuis localStorage
  getUsers(): any[] {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  // Sauvegarder tous les utilisateurs dans localStorage
  saveUsers(users: any[]) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  // Enregistrer un nouvel utilisateur
  register(user: any): { success: boolean; message?: string } {
    const users = this.getUsers();
    const exists = users.find(u => u.email === user.email);
    if (exists) {
      return { success: false, message: 'Cet email est déjà utilisé.' };
    }

    users.push(user);
    this.saveUsers(users);

    // connecter automatiquement après inscription
    this.user = user;
    localStorage.setItem('currentUser', JSON.stringify(user));

    return { success: true };
  }

  // Connexion
  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      this.user = found;
      localStorage.setItem('currentUser', JSON.stringify(found));
      return true;
    }
    return false;
  }

  // Récupérer l'utilisateur connecté
  getUser() {
    if (this.user) return this.user;
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  }

  // Déconnexion
  logout() {
    this.user = null;
    localStorage.removeItem('currentUser');
  }

  // Vérifier si connecté
  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }
}

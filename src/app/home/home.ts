import { Component } from '@angular/core';
import { UserService } from '../user';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  user: any;
constructor(private userService: UserService, private router: Router) {
  this.user = this.userService.getUser();

  if (!this.user) {
    this.router.navigate(['/login']);
  }
}


  
  getInitial() {
    if (!this.user || !this.user.nom) return '?';
    return this.user.nom.charAt(0).toUpperCase();
  }

 logout() {
  if (confirm("Voulez-vous vraiment vous déconnecter ?")) {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}

}

import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { Auth } from '../../services/auth';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private auth: Auth, private router: Router, private toastr: ToastrService) { }

  logout() {
    this.auth.logout().subscribe({
      next: (res: any) => {
        console.log("Logout Success", res);
        localStorage.removeItem('isLoggedIn');
        this.toastr.success(res)
        this.router.navigate(['/login'])
      }, error: (err: any) => {
        console.log("Logout Fail", err);
      }
    })
  }
}

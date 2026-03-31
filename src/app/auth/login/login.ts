import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private auth: Auth, private router: Router,
    private toastr: ToastrService
  ) { }

  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  })

  get userName() {
    return this.loginForm.get('username')
  }
  get password() {
    return this.loginForm.get('password')
  }

  loginSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched()
    }
    const formData = this.loginForm.value;
    this.auth.login(formData).subscribe({
      next: (res: any) => {
        console.log("Login Success", res);
        this.toastr.success(res)
        localStorage.setItem('isLoggedIn', 'true');
        this.loginForm.reset();
        this.router.navigate(['/emp'])

      }, error: (err: any) => {
        console.log("Login Fail", err);
        this.toastr.error("Login Failed")
        if (err.status === 401) {
          console.log("Invalid Credentials");
        } else {
          console.log("Something went wrong");
        }
      }
    })
  }
}

import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  constructor(private auth: Auth, private router: Router, private toastr: ToastrService) { }

  registerForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  })

  get userName() {
    return this.registerForm.get('username')
  }
  get password() {
    return this.registerForm.get('password')
  }

  registerSubmit() {
    // 1. check for validations
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched(); // show all err.
    }
    // 2 get form data
    const formData = this.registerForm.value;
    console.log("Form Data" + formData);

    // 3 call service
    this.auth.register(formData).subscribe({
      next: (res: any) => {
        console.log("Register Successful", res);
        this.toastr.success(res)
        // 4. Reset form
        this.registerForm.reset();

        this.router.navigate(['/login'])
      }, error: (err: any) => {
        console.log("Register Fail", err);
        this.toastr.error("Register Failed")
        if (err.status === 400) {
          console.log("Bad Request - check data");
        } else if (err.status === 409) {
          console.log("User already exists");
        } else {
          console.log("Something went wrong");
        }
      }
    })
  }
}

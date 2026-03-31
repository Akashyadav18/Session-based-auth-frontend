import { ChangeDetectorRef, Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Employee } from '../../services/employee';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-emp',
  imports: [],
  templateUrl: './emp.html',
  styleUrl: './emp.css',
})
export class Emp {

  message: any = {}

  constructor(private employee: Employee,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit() {
    this.getHi();
  }

  getHi() {
    this.employee.getEmp().subscribe({
      next: (res: any) => {
        console.log(res);
        this.message = res;
        this.cdr.detectChanges();
        this.toastr.success(res)
      },
      error: (err: any) => {
        console.log(err);
        if (err.status === 403) {
          this.toastr.error("Unauthorized")
          this.router.navigate(['/login'])
        }
        // this.toastr.error(err)
      }
    })
  }
}

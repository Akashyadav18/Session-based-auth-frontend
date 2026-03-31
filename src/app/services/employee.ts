import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Employee {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getEmp() {
    return this.http.get(`${this.apiUrl}/hi`, { withCredentials: true, responseType: 'text' })
  }
}

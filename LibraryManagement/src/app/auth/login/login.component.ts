
import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  showModal = true;
  isLoggedIn = false;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    role: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private router: Router) {}

  login() {

    if (this.loginForm.invalid) {
      alert('Please fill all fields');
      return;
    }

    const role = this.loginForm.value.role;

    // save login state
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', role!);

    this.isLoggedIn = true;
    this.showModal = false;

    if (role === 'user') {
      this.router.navigate(['/user-dashboard']);
    } 
    else if (role === 'admin') {
      this.router.navigate(['/dashboard']);
    }
  }

  openModal() {
    this.showModal = true;
  }

  logout() {
    localStorage.clear();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}















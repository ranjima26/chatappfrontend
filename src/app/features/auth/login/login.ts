import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Apiservice } from '../../../service/apiservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  api = inject(Apiservice)
  navigate = inject(Router)
  hidePassword = true;

  LoginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.LoginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

onSubmit() {
  if (this.LoginForm.invalid) {
    alert('Please fill in all required fields correctly.');
    return;
  }

  this.api.loginAPI(this.LoginForm.value).subscribe({
    next: (res: any) => {

      console.log("FULL RESPONSE:", res);
      console.log("ROLE FROM BACKEND:", res.user?.role);

      // ✅ Save token
      sessionStorage.setItem('token', res.token);

      // ✅ Save user
      sessionStorage.setItem('user', JSON.stringify(res.user));

      // ✅ Safe role handling
      const role = res.user?.role?.trim().toLowerCase();

      alert('Login successful!');

      // ✅ Role-based navigation
      if (role === 'admin') {
        this.navigate.navigate(['/admin']);
      } else {
        this.navigate.navigate(['/dashboard']);
      }
    },

    error: (err: any) => {
      console.log('Login Error:', err);
      alert(err.error?.message || 'Login failed');
    }
  });
}
}

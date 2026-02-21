import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Apiservice } from '../../../service/apiservice';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  api = inject(Apiservice)
  router = inject(Router)
  hidePassword = true;

  registerForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
  if (this.registerForm.valid) {

    this.api.registerAPI(this.registerForm.value)
      .subscribe({
        next: (res: any) => {
          console.log( res);
          alert("Registration successful!");

         this.router.navigate(['/auth/login'])

        },
        error: (err: any) => {
          console.log("Register Error:", err);
          alert(err.error.message || "Registration failed");
        }
      });

  }
}

}

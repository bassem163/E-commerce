import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { InputComponent } from "../../../shared/components/input/input.component";
import { Subscription } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputComponent, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder);
  private readonly cookieService = inject(CookieService);

  subscription: Subscription = new Subscription();

  msgError: string = '';
  isLoading: boolean = false;

  loginForm!: FormGroup 

  ngOnInit(): void {
    this.initForm();
  }

  initForm():void {
    this.loginForm = this.formBuilder.group({
    email:[null, [Validators.required, Validators.email]],
    password:[null,[Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]]
  });
  }

  submitForm(): void {
    if (this.loginForm.valid) {

      this.subscription.unsubscribe();
      this.isLoading = true;

      this.subscription = this.authService.loginForm(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.message === 'success') {

            this.cookieService.set('token', res.token)

            this.msgError = '';
            setTimeout(() => {
              this.router.navigate(['/home']);
            }, 1500);
          }
          this.isLoading = false;
        },

        error: (err) => {
          this.msgError = err.error.message;
          this.isLoading = false;
        }
      })
    }
  }
}

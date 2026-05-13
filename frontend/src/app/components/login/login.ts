import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { AuthService }
from '../../services/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'
})

export class LoginComponent {

  email = '';

  password = '';

  constructor(

    private authService: AuthService,

    private router: Router

  ) { }

  login() {

    const data = {

      email: this.email,

      password: this.password
    };

    this.authService.login(data)

      .subscribe({

        next: (res: any) => {

          localStorage.setItem(
            'token',
            res.token
          );

          // STORE EMAIL
          localStorage.setItem(
            'email',
            this.email
          );

          alert("Login Success");

          this.router.navigate(
            ['/dashboard']
          );
        },

        error: () => {

          alert(
            "Invalid Credentials"
          );
        }
      });
  }
}
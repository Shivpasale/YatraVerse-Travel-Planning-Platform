import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';

  constructor(
    private authService: AuthService
  ) { }

  register() {

    const data = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.authService.register(data)
      .subscribe({

        next: () => {

          alert("Registered Successfully");
        },

        error: () => {

          alert("Registration Failed");
        }
      });
  }
}
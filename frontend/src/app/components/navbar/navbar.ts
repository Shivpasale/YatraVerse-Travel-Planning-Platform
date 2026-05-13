import { Component } from '@angular/core';

import {
  Router,
  RouterLink
} from '@angular/router';

import { CommonModule }
from '@angular/common';

@Component({

  selector: 'app-navbar',

  standalone: true,

  imports: [
    RouterLink,
    CommonModule
  ],

  templateUrl: './navbar.html',

  styleUrl: './navbar.css'
})

export class NavbarComponent {

  darkMode = false;

  constructor(
    private router: Router
  ) { }

  toggleTheme() {

    this.darkMode =
    !this.darkMode;

    if(this.darkMode) {

      document.body.classList
      .add('dark-theme');

    } else {

      document.body.classList
      .remove('dark-theme');
    }
  }

  logout() {

    localStorage.clear();

    this.router.navigate(['/']);
  }
}
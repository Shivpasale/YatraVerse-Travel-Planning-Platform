import { Component } from '@angular/core';

import { FormsModule }
from '@angular/forms';

import { CommonModule }
from '@angular/common';

import {
  DomSanitizer,
  SafeResourceUrl
} from '@angular/platform-browser';

import { NavbarComponent }
from '../navbar/navbar';

@Component({

  selector: 'app-maps',

  standalone: true,

  imports: [
    FormsModule,
    CommonModule,
    NavbarComponent
  ],

  templateUrl: './maps.html',

  styleUrl: './maps.css'
})

export class MapsComponent {

  destination = '';

  mapUrl!: SafeResourceUrl;

  constructor(
    private sanitizer: DomSanitizer
  ) { }

  searchMap() {

    const url =

    `https://www.google.com/maps?q=${this.destination}&output=embed`;

    this.mapUrl =

    this.sanitizer
      .bypassSecurityTrustResourceUrl(url);
  }
}
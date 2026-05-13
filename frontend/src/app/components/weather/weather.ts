import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import { WeatherService } from '../../services/weather.service';

import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-weather',

  standalone: true,

  imports: [
    FormsModule,
    CommonModule,
    NavbarComponent
  ],

  templateUrl: './weather.html',

  styleUrl: './weather.css'
})

export class WeatherComponent {

  city = '';

  weather: any;

  constructor(
    private weatherService: WeatherService
  ) { }

  searchWeather() {

    this.weatherService
      .getWeather(this.city)

      .subscribe({

        next: (res: any) => {

          this.weather = res;
        },

        error: () => {

          alert("City Not Found");
        }
      });
  }
}
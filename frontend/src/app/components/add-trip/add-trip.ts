import { Component } from '@angular/core';

import { FormsModule }
from '@angular/forms';

import { TripService }
from '../../services/trip.service';

import { NavbarComponent }
from '../navbar/navbar';

@Component({

  selector: 'app-add-trip',

  standalone: true,

  imports: [
    FormsModule,
    NavbarComponent
  ],

  templateUrl: './add-trip.html',

  styleUrl: './add-trip.css'
})

export class AddTripComponent {

  title = '';

  destination = '';

  budget = '';

  description = '';

  constructor(
    private tripService: TripService
  ) { }

  addTrip() {

    const data = {

      title: this.title,

      destination: this.destination,

      budget: this.budget,

      description: this.description,

      // USER EMAIL
      userEmail:
      localStorage.getItem('email')
    };

    this.tripService.addTrip(data)

      .subscribe({

        next: () => {

          alert("Trip Added");
        },

        error: () => {

          alert("Failed");
        }
      });
  }
}
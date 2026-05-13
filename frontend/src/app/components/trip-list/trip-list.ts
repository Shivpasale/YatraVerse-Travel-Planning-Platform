import { Component } from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import { TripService }
from '../../services/trip.service';

import { NavbarComponent }
from '../navbar/navbar';

@Component({

  selector: 'app-trip-list',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent
  ],

  templateUrl: './trip-list.html',

  styleUrl: './trip-list.css'
})

export class TripListComponent {

  trips: any[] = [];

  constructor(
    private tripService: TripService
  ) {

    this.loadTrips();
  }

  loadTrips() {

    const email =
    localStorage.getItem('email');

    this.tripService
      .getTrips(email!)

      .subscribe({

        next: (res: any) => {

          this.trips = res;
        }
      });
  }

  deleteTrip(id: number) {

    if(confirm(
      "Are you sure?"
    )) {

      this.tripService
        .deleteTrip(id)

        .subscribe({

          next: () => {

            alert(
              "Trip Deleted"
            );

            this.loadTrips();
          }
        });
    }
  }

  editTrip(trip: any) {

    const title =
      prompt(
        "Enter Title",
        trip.title
      );

    const destination =
      prompt(
        "Enter Destination",
        trip.destination
      );

    const budget =
      prompt(
        "Enter Budget",
        trip.budget
      );

    const description =
      prompt(
        "Enter Description",
        trip.description
      );

    const updatedTrip = {

      title,
      destination,
      budget,
      description
    };

    this.tripService
      .updateTrip(
        trip.id,
        updatedTrip
      )

      .subscribe({

        next: () => {

          alert(
            "Trip Updated"
          );

          this.loadTrips();
        }
      });
  }
}
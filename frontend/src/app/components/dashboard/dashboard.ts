import { Component } from '@angular/core';

import { CommonModule }
from '@angular/common';

import { NavbarComponent }
from '../navbar/navbar';

import { TripService }
from '../../services/trip.service';

@Component({

  selector: 'app-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    NavbarComponent
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.css'
})

export class DashboardComponent {

  totalTrips = 0;

  totalBudget = 0;

  totalDestinations = 0;

  recentTrips: any[] = [];

  username = '';

  constructor(
    private tripService: TripService
  ) {

    this.username =
    localStorage.getItem('email') || '';

    this.loadDashboard();
  }

  loadDashboard() {

    const email =
    localStorage.getItem('email');

    this.tripService
      .getTrips(email!)

      .subscribe({

        next: (res: any) => {

          this.recentTrips =
          res.slice(0, 3);

          this.totalTrips =
          res.length;

          this.totalBudget =
          res.reduce(

            (
              sum: number,
              trip: any
            ) =>

            sum + Number(trip.budget),

            0
          );

          const destinations =
          new Set(

            res.map(
              (trip: any) =>
              trip.destination
            )
          );

          this.totalDestinations =
          destinations.size;
        }
      });
  }
}
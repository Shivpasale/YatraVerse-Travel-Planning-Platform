import { Routes } from '@angular/router';

import { LoginComponent }
from './components/login/login';

import { RegisterComponent }
from './components/register/register';

import { DashboardComponent }
from './components/dashboard/dashboard';

import { TripListComponent }
from './components/trip-list/trip-list';

import { AddTripComponent }
from './components/add-trip/add-trip';

import { WeatherComponent }
from './components/weather/weather';

import { MapsComponent }
from './components/maps/maps';

import { GalleryComponent }
from './components/gallery/gallery';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent
  },

  {
    path: 'trips',
    component: TripListComponent
  },

  {
    path: 'add-trip',
    component: AddTripComponent
  },

  {
    path: 'weather',
    component: WeatherComponent
  },

  {
  path: 'gallery',
  component: GalleryComponent
  },
  {
    path: 'maps',
    component: MapsComponent
  }
  
];
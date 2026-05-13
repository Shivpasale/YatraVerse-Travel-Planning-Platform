import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class TripService {

  private baseUrl =
    'http://localhost:8080/api/trips';

  constructor(
    private http: HttpClient
  ) { }

  getTrips(email: string) {

    return this.http.get(
      `${this.baseUrl}/${email}`
    );
  }

  addTrip(data: any) {

    return this.http.post(
      this.baseUrl,
      data
    );
  }

  updateTrip(
      id: number,
      data: any) {

    return this.http.put(
      `${this.baseUrl}/${id}`,
      data
    );
  }

  deleteTrip(id: number) {

    return this.http.delete(
      `${this.baseUrl}/${id}`
    );
  }
}
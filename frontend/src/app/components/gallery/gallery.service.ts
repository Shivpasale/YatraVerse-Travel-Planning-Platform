import { Injectable } from '@angular/core';

import { HttpClient }
from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class GalleryService {

  private baseUrl =
  'http://localhost:8080/api/gallery';

  constructor(
    private http: HttpClient
  ) {}

  uploadImage(data: FormData) {

    return this.http.post(
      this.baseUrl,
      data
    );
  }

  getImages(email: string) {

    return this.http.get(

      `${this.baseUrl}/${email}`
    );
  }
}
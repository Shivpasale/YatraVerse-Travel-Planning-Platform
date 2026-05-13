import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { GalleryService } from '../../services/gallery.service';

import { NavbarComponent } from '../navbar/navbar';
@Component({

  selector: 'app-gallery',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent
  ],

  templateUrl: './gallery.html',

  styleUrl: './gallery.css'
})

export class GalleryComponent {

  selectedFile!: File;

  title = '';

  images: any[] = [];

  constructor(
    private galleryService: GalleryService
  ) {

    this.loadImages();
  }

  onFileChange(event: any) {

    this.selectedFile =
    event.target.files[0];
  }

  uploadImage() {

    const formData =
    new FormData();

    formData.append(
      'file',
      this.selectedFile
    );

    formData.append(
      'title',
      this.title
    );

    formData.append(
      'email',
      localStorage.getItem('email')!
    );

    this.galleryService
    .uploadImage(formData)

    .subscribe({

      next: () => {

        alert(
          "Image Uploaded"
        );

        this.loadImages();
      }
    });
  }

  loadImages() {

    const email =
    localStorage.getItem('email');

    this.galleryService
    .getImages(email!)

    .subscribe({

      next: (res: any) => {

        this.images = res;
      }
    });
  }
}
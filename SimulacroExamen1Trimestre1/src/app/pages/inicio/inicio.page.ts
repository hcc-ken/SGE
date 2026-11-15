import {Component, CUSTOM_ELEMENTS_SCHEMA, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonImg,
  IonLabel,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonCard, IonLabel, IonImg, IonCardContent, IonButton, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class InicioPage implements OnInit {
  slides: {img: string; color: string; desc: string }[] = [
    {
      img: 'assets/images/logo.avif',
      color: 'secondary',
      desc: 'The logo.',
    },
    {
      img: 'assets/images/approved.png',
      color: 'primary',
      desc: 'Approved',
    },
    {
      img: 'assets/images/link.jpg',
      color: 'success',
      desc: 'Link',
    }
  ]
  constructor() {}

  ngOnInit() {}
}

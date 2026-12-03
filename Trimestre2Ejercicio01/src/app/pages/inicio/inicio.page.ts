import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonRefresher,
  IonSkeletonText,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {OnePieceService} from "../../services/one-piece-service";
import {Season} from "../../models/byAllSeasons.models";
import {HeaderComponent} from "../../components/header/header.component";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonItem, IonLabel, IonList, IonSkeletonText, IonRefresher],
})
export class InicioPage implements OnInit {
  private readonly onePieceService: OnePieceService = inject(OnePieceService);
  seasons = signal<Season[]>([]);
  currentPage = signal<number>(1);

  //Skeleton
  isLoading = signal<boolean>(true);


  constructor() {}

  ngOnInit() {
    this.loadSeasons();
  }

  private loadSeasons() {
    this.onePieceService.getByAllSeasons().subscribe(
      {
        next: res => {
          this.seasons.set(res);
          //skeleton
          this.isLoading.set(false);
        },
        error: err => {
          console.error('Error fetching seasons:', err);
          this.isLoading.set(false);
        }
      })
  }
}

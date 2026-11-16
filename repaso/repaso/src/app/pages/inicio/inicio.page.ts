import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonAvatar, IonContent, IonHeader, IonItem, IonLabel, IonTitle, IonToolbar} from '@ionic/angular';
import {DbService} from "../../services/db.service";
import {dataDragonBall} from "../models/db.models";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonAvatar, IonLabel],
})
export class InicioPage implements OnInit {
  private readonly dbService: DbService = inject(DbService);
  dataDragonBallMaterials = signal(<dataDragonBall[]>([]));
  constructor() {}

  ngOnInit() {
    this.loadData()
  }

  private loadData() {
    this.dbService.getDragonBallMaterials().subscribe(
      {
        next: result => {
          this.dataDragonBallMaterials.set(result.items);
        },
        error: error => {
          console.log(error);
        }
      }
    );
  }
}

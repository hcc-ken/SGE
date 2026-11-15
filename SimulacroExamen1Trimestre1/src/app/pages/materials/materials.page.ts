import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  InfiniteScrollCustomEvent,
  IonAvatar,
  IonButton, IonButtons,
  IonContent,
  IonHeader, IonIcon,
  IonImg, IonInfiniteScroll, IonInfiniteScrollContent,
  IonItem, IonLabel,
  IonMenuToggle, IonModal, IonText,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {MenuComponent} from "../../components/menu/menu.component";
import {ZeldaService} from "../../services/zelda.service";
import {dataZelda} from "../../models/zelda.models";
import {addIcons} from "ionicons";
import {power} from "ionicons/icons";
import {ToastService} from "../../services/toast-service";

@Component({
  selector: 'app-materials',
  templateUrl: './materials.page.html',
  styleUrls: ['./materials.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonAvatar, IonImg, IonAvatar, IonHeader, IonTitle, IonToolbar, IonMenuToggle, MenuComponent, IonButton, IonItem, IonLabel, IonModal, IonButtons, IonIcon, IonText, IonInfiniteScroll, IonInfiniteScrollContent],
})
export class MaterialsPage implements OnInit {
  private readonly zeldaService: ZeldaService = inject(ZeldaService);
  dataZeldaMaterials= signal<dataZelda[]>([]);
  protected readonly randomNumber = signal<number>(0);
  private toastService = inject(ToastService);
  currentPage = signal<number>(0);
  materials = signal<dataZelda[]>([]);
  constructor() {
    addIcons({power})
  }

  ngOnInit() {
    this.loadData();
  }

  private loadData() {
    this.zeldaService.getZeldaMaterials().subscribe(
      {
        next: result => {
          this.dataZeldaMaterials.set(result.data);
        },
        error:error => {
          console.log(error);
        }
      }
    );
  }

  async onWillDismiss(event: any) {

    if (event.detail.role === 'aceptar') {
      this.toastService.mostrarToast(
        'Has aceptado',
        'success',
        'bottom'
      );
    }

    if (event.detail.role === 'cancel') {
      this.toastService.mostrarToast(
        'Has cancelado',
        'danger',
        'bottom'
      );
    }

  }

  protected generateRandom() {
    this.randomNumber.set(Math.floor(Math.random() * this.dataZeldaMaterials().length));
  }

  private loadMaterials() {
    // @ts-ignore
    this.zeldaService.getZeldaMaterials(this.currentPage()).subscribe(
      {
        next: res => {
          // @ts-ignore
          this.materials.set(res.message);
        },
        error: err => {
          console.error(err);
        }
      }
    )
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  protected loadMore(event: InfiniteScrollCustomEvent) {
    this.currentPage.update(pag => pag + 1)
    // @ts-ignore
    this.zeldaService.getZeldaMaterials(this.currentPage()).subscribe({
      next: res => {
        // @ts-ignore
        this.materials.update(chars => [...chars, ...res.message]);
        event.target.complete();
      },
      error: err => {
        console.error(err);
        event.target.complete();
      }
    })
  }

}

import {inject, Service} from '@angular/core';
import {ToastController} from "@ionic/angular";

@Service()
export class ToastService {
  private readonly toastController: ToastController = inject(ToastController);
  async mostrarToast(message: string, color: string, position: 'top'|'bottom'|'middle') {
    const toast = await this.toastController.create({
      message,
      color,
      position,
      duration: 2000
    });
    await toast.present();
  }
}

import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  constructor(private toastCtrl: ToastController) {}

  /**
   * Muestra un toast en pantalla
   * @param message Mensaje a mostrar
   * @param duration Duración en ms (default: 2000)
   * @param color Color del toast (default: 'danger')
   */
  async show(message: string, duration: number = 2000, color: string = 'danger') {
    const toast = await this.toastCtrl.create({
      message,
      duration,
      color,   // Cualquier color como 'success', 'warning', 'primary', etc. 
      position: 'top'
    });
    toast.present();
  }
}

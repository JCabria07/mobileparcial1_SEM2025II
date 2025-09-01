import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {

  private apiUrl = environment.countriesApiUrl;

  constructor() {}

  // Función asíncrona para traer los países
  async getCountries(): Promise<any[]> {
  try {
    const response = await fetch(this.apiUrl);
    if (!response.ok) throw new Error('Error al obtener los países');

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error en getCountries:', error);
    return [];
  }
}
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonContent,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonInput,
  IonSpinner,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  thermometerOutline,
  waterOutline,
  compassOutline,
  logOutOutline,
} from 'ionicons/icons';
import { WeatherService } from '../services/weather';
import { WeatherResponse } from '../models/weather.interface';
import { AuthService } from '../services/auth.service';

interface PredefinedLocation {
  name: string;
  lat: number;
  lon: number;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonContent,
    IonText,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonInput,
    IonSpinner,
  ],
})
export class HomePage implements OnInit {
  latitudeInput: number = -2.9001;
  longitudeInput: number = -79.0059;

  weatherData?: WeatherResponse;
  isLoading: boolean = false;
  errorMessage: string = '';

  predefinedLocations: PredefinedLocation[] = [
    { name: 'Cuenca', lat: -2.9001, lon: -79.0059 },
    { name: 'Quito', lat: -0.1807, lon: -78.4678 },
    { name: 'Guayaquil', lat: -2.1894, lon: -79.889 },
  ];

  constructor(
    private weatherService: WeatherService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      thermometerOutline,
      waterOutline,
      compassOutline,
      logOutOutline,
    });
  }

  ngOnInit(): void {
    this.consultarClima(this.latitudeInput, this.longitudeInput);
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  private coordenadasEnRango(lat: number, lon: number): boolean {
    return (
      !Number.isNaN(lat) &&
      !Number.isNaN(lon) &&
      lat >= -90 &&
      lat <= 90 &&
      lon >= -180 &&
      lon <= 180
    );
  }

  consultarManual(): void {
    const lat = Number(this.latitudeInput);
    const lon = Number(this.longitudeInput);

    if (
      this.latitudeInput === null ||
      this.latitudeInput === undefined ||
      String(this.latitudeInput).trim() === '' ||
      this.longitudeInput === null ||
      this.longitudeInput === undefined ||
      String(this.longitudeInput).trim() === '' ||
      Number.isNaN(lat) ||
      Number.isNaN(lon)
    ) {
      this.errorMessage =
        'Por favor ingresa valores numéricos válidos de latitud y longitud.';
      this.cdr.detectChanges();
      return;
    }

    if (!this.coordenadasEnRango(lat, lon)) {
      this.errorMessage =
        'Coordenadas fuera de rango: la latitud debe estar entre -90 y 90, y la longitud entre -180 y 180.';
      this.cdr.detectChanges();
      return;
    }

    this.consultarClima(lat, lon);
  }

  seleccionarUbicacion(lat: number, lon: number): void {
    this.latitudeInput = lat;
    this.longitudeInput = lon;
    this.consultarClima(lat, lon);
  }

  private consultarClima(lat: number, lon: number): void {
    if (!this.coordenadasEnRango(lat, lon)) {
      this.errorMessage =
        'Coordenadas fuera de rango: la latitud debe estar entre -90 y 90, y la longitud entre -180 y 180.';
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.weatherService.getWeather(lat, lon).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al consultar Open-Meteo:', err);
        this.errorMessage = 'Error al obtener la telemetría desde Open-Meteo.';
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
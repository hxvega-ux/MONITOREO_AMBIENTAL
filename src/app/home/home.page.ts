import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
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
import { thermometerOutline, waterOutline, compassOutline } from 'ionicons/icons';
import { WeatherService } from '../services/weather';
import { WeatherResponse } from '../models/weather.interface';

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
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ thermometerOutline, waterOutline, compassOutline });
  }

  ngOnInit(): void {
    this.consultarClima(this.latitudeInput, this.longitudeInput);
  }

  consultarManual(): void {
    if (
      this.latitudeInput !== null &&
      this.latitudeInput !== undefined &&
      this.longitudeInput !== null &&
      this.longitudeInput !== undefined &&
      !Number.isNaN(Number(this.latitudeInput)) &&
      !Number.isNaN(Number(this.longitudeInput))
    ) {
      this.consultarClima(Number(this.latitudeInput), Number(this.longitudeInput));
    } else {
      this.errorMessage = 'Por favor ingresa valores numéricos válidos de latitud y longitud.';
      this.cdr.detectChanges();
    }
  }

  seleccionarUbicacion(lat: number, lon: number): void {
    this.latitudeInput = lat;
    this.longitudeInput = lon;
    this.consultarClima(lat, lon);
  }

  private consultarClima(lat: number, lon: number): void {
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
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class Home {
  protected readonly currentTestimonial = signal(0);

  protected readonly testimonials = [
    {
      text: "«¡El mejor viaje de mi vida! Todo estuvo perfectamente coordinado. El itinerario en Tokio superó mis expectativas con creces y la atención al detalle fue inmejorable.»",
      author: "Sofía Martínez",
      location: "Bogotá, Colombia",
      avatar: "👩‍💼"
    },
    {
      text: "«Una experiencia inigualable. Santorini es hermoso y el hotel recomendado fue un auténtico ensueño. El soporte 24/7 nos salvó de perder un vuelo de conexión. Altamente recomendado.»",
      author: "Carlos Gómez",
      location: "Santiago, Chile",
      avatar: "👨‍💻"
    },
    {
      text: "«Visitar Machu Picchu con los guías locales recomendados fue increíble. El servicio fue sumamente personalizado e impecable de inicio a fin. Sin duda repetiremos.»",
      author: "Elena Rodríguez",
      location: "Lima, Perú",
      avatar: "👩‍⚕️"
    }
  ];

  nextTestimonial(): void {
    this.currentTestimonial.update(idx => (idx + 1) % this.testimonials.length);
  }

  prevTestimonial(): void {
    this.currentTestimonial.update(idx => (idx - 1 + this.testimonials.length) % this.testimonials.length);
  }

  setTestimonial(idx: number): void {
    this.currentTestimonial.set(idx);
  }
}

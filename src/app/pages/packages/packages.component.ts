import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-packages',
  imports: [FormsModule],
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.css',
})
export class Packages {
  protected readonly packages = [
    {
      id: 'tokyo-adventure',
      title: 'Tokio y Kioto Imperial',
      duration: '8 Días / 7 Noches',
      basePrice: 1699,
      includes: ['Vuelo de ida y vuelta', 'Hoteles de 4 estrellas', 'Tren bala Shinkansen', 'Guía bilingüe', 'Desayunos incluidos'],
      image: '/images/dest_tokyo.png'
    },
    {
      id: 'santorini-romance',
      title: 'Santorini Romance Escapade',
      duration: '5 Días / 4 Noches',
      basePrice: 1199,
      includes: ['Hospedaje boutique con vista', 'Paseo en catamarán privado', 'Cata de vinos locales', 'Traslados aeropuerto', 'Desayunos flotantes'],
      image: '/images/dest_santorini.png'
    },
    {
      id: 'paris-lights',
      title: 'Luces y Arte de París',
      duration: '6 Días / 5 Noches',
      basePrice: 1399,
      includes: ['Vuelos directos', 'Pase de museos (Louvre, etc.)', 'Crucero por el Sena', 'Hotel céntrico', 'Tour gastronómico a pie'],
      image: '/images/dest_paris.png'
    },
    {
      id: 'machu-picchu-explorer',
      title: 'Machu Picchu y Camino Inca',
      duration: '7 Días / 6 Noches',
      basePrice: 999,
      includes: ['Boleto de tren Expedition', 'Entradas y guías oficiales', 'Hotel en Cusco y Aguas Calientes', 'Todos los traslados terrestres', 'Comidas típicas'],
      image: '/images/dest_machu_picchu.png'
    }
  ];

  // Booking Calculator signals
  protected readonly selectedPackageIndex = signal(0);
  protected readonly numTravelers = signal(1);
  protected readonly addInsurance = signal(false);
  protected readonly addTours = signal(false);
  protected readonly upgradeHotel = signal(false);

  // Inquiry Modal signals
  protected readonly showModal = signal(false);
  protected readonly inquiryName = signal('');
  protected readonly inquiryEmail = signal('');
  protected readonly inquiryPhone = signal('');
  protected readonly inquiryMessage = signal('');
  protected readonly inquirySuccess = signal(false);

  // Computations
  protected readonly activePackage = computed(() => this.packages[this.selectedPackageIndex()]);
  
  protected readonly baseCost = computed(() => this.activePackage().basePrice * this.numTravelers());
  protected readonly insuranceCost = computed(() => this.addInsurance() ? 50 * this.numTravelers() : 0);
  protected readonly toursCost = computed(() => this.addTours() ? 120 * this.numTravelers() : 0);
  protected readonly hotelUpgradeCost = computed(() => this.upgradeHotel() ? 200 * this.numTravelers() : 0);
  
  protected readonly totalCost = computed(() => {
    return this.baseCost() + this.insuranceCost() + this.toursCost() + this.hotelUpgradeCost();
  });

  selectPackage(index: number): void {
    this.selectedPackageIndex.set(index);
    // Reset calculator options when switching packages
    this.addInsurance.set(false);
    this.addTours.set(false);
    this.upgradeHotel.set(false);
  }

  // Modal Actions
  openInquiryModal(): void {
    this.inquirySuccess.set(false);
    // Prefill messaging with selection
    const pkg = this.activePackage();
    this.inquiryMessage.set(`Hola, me gustaría solicitar información para el paquete "${pkg.title}" para ${this.numTravelers()} personas. Costo estimado calculado: $${this.totalCost()}.`);
    this.showModal.set(true);
  }

  closeInquiryModal(): void {
    this.showModal.set(false);
  }

  submitInquiry(event: Event): void {
    event.preventDefault();
    if (!this.inquiryName() || !this.inquiryEmail()) {
      return;
    }
    
    // Simulate submission
    this.inquirySuccess.set(true);
    
    // Clear form after 2 seconds and close
    setTimeout(() => {
      this.closeInquiryModal();
      this.inquiryName.set('');
      this.inquiryEmail.set('');
      this.inquiryPhone.set('');
      this.inquiryMessage.set('');
      this.inquirySuccess.set(false);
    }, 2500);
  }
}

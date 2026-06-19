import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-destinations',
  imports: [RouterLink, FormsModule],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.css',
})
export class Destinations {
  protected readonly searchQuery = signal('');
  protected readonly selectedRegion = signal('Todos');
  protected readonly favorites = signal<Set<string>>(new Set());

  // Sensation Filters Signals (0 - 100)
  protected readonly metronome = signal(50);
  protected readonly luminosity = signal(50);

  protected readonly destinations = [
    {
      id: 'tokyo',
      title: 'Tokio',
      country: 'Japón',
      region: 'Asia',
      image: '/images/dest_tokyo.png',
      price: '$1,299 - $2,499',
      description: 'Una metrópolis deslumbrante donde los templos ancestrales se mezclan con rascacielos futuristas y luces de neón.',
      metronome: 95, // Neón/Acelerado
      luminosity: 80 // Brillante
    },
    {
      id: 'santorini',
      title: 'Santorini',
      country: 'Grecia',
      region: 'Europa',
      image: '/images/dest_santorini.png',
      price: '$999 - $1,899',
      description: 'El paraíso griego con casas blancas, domos azules e increíbles atardeceres sobre el mar Egeo.',
      metronome: 15, // Zen/Lento
      luminosity: 95 // Radiante
    },
    {
      id: 'paris',
      title: 'París',
      country: 'Francia',
      region: 'Europa',
      image: '/images/dest_paris.png',
      price: '$1,199 - $2,299',
      description: 'La ciudad del amor, famosa por su gastronomía de clase mundial, museos icónicos y la imponente Torre Eiffel.',
      metronome: 60, // Intermedio
      luminosity: 55 // Moderado
    },
    {
      id: 'machu-picchu',
      title: 'Machu Picchu',
      country: 'Perú',
      region: 'América',
      image: '/images/dest_machu_picchu.png',
      price: '$899 - $1,599',
      description: 'La enigmática ciudadela inca construida en lo alto de los Andes peruanos, rodeada de selva y misterio.',
      metronome: 5,  // Ultra Zen
      luminosity: 35 // Sombrío/Místico
    }
  ];

  protected readonly regions = ['Todos', 'Europa', 'Asia', 'América'];

  protected readonly filteredDestinations = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const region = this.selectedRegion();
    const activeMetronome = this.metronome();
    const activeLuminosity = this.luminosity();
    
    return this.destinations.filter(dest => {
      const matchesSearch = dest.title.toLowerCase().includes(query) || 
                            dest.country.toLowerCase().includes(query) || 
                            dest.description.toLowerCase().includes(query);
      
      const matchesRegion = region === 'Todos' || dest.region === region;
      
      // Filter by sensation tolerance (+- 35 points deviation)
      const matchesSensation = Math.abs(dest.metronome - activeMetronome) <= 35 && 
                               Math.abs(dest.luminosity - activeLuminosity) <= 35;

      return matchesSearch && matchesRegion && matchesSensation;
    });
  });

  toggleFavorite(id: string): void {
    const currentFavs = new Set(this.favorites());
    if (currentFavs.has(id)) {
      currentFavs.delete(id);
    } else {
      currentFavs.add(id);
    }
    this.favorites.set(currentFavs);
  }

  isFavorite(id: string): boolean {
    return this.favorites().has(id);
  }

  protected readonly favoriteCount = computed(() => this.favorites().size);

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedRegion.set('Todos');
    this.metronome.set(50);
    this.luminosity.set(50);
  }
}

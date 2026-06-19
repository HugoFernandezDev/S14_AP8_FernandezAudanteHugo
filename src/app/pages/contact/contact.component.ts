import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class Contact {
  // Contact Form Signals
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly subject = signal('');
  protected readonly message = signal('');
  protected readonly submitted = signal(false);

  // FAQ Accordion State
  protected readonly activeFaqIndex = signal<number | null>(null);

  protected readonly faqs = [
    {
      question: '¿Cómo puedo reservar un paquete?',
      answer: 'Puedes iniciar tu reservación usando nuestra calculadora interactiva en la sección "Paquetes" y enviando una solicitud. También puedes escribirnos directamente a través de este formulario y un asesor te atenderá personalmente.'
    },
    {
      question: '¿Cuáles son las políticas de cancelación?',
      answer: 'Ofrecemos cancelación gratuita y reembolsos completos hasta 15 días antes de la fecha programada de tu viaje para la mayoría de los paquetes. Ciertas tarifas promocionales o pasajes aéreos específicos pueden estar sujetos a condiciones particulares.'
    },
    {
      question: '¿Los paquetes incluyen vuelos internacionales?',
      answer: 'Sí, algunos de nuestros paquetes insignias incluyen vuelos de ida y vuelta desde las principales capitales de América Latina y España. Para el resto, ofrecemos asesoría para adquirir tus vuelos o podemos agregarlos a tu cotización a precios preferenciales.'
    },
    {
      question: '¿Ofrecen opciones de viaje a la medida?',
      answer: '¡Totalmente! Nos especializamos en diseñar itinerarios 100% personalizados para parejas, familias, grupos corporativos o viajeros solitarios. Indícanos tus destinos ideales en el mensaje y crearemos un itinerario a tu medida.'
    }
  ];

  toggleFaq(idx: number): void {
    if (this.activeFaqIndex() === idx) {
      this.activeFaqIndex.set(null);
    } else {
      this.activeFaqIndex.set(idx);
    }
  }

  submitContactForm(event: Event): void {
    event.preventDefault();
    if (!this.name() || !this.email() || !this.subject() || !this.message()) {
      return;
    }
    
    // Simulate API Submission
    this.submitted.set(true);

    // Reset Form fields after 3 seconds
    setTimeout(() => {
      this.name.set('');
      this.email.set('');
      this.subject.set('');
      this.message.set('');
      this.submitted.set(false);
    }, 3500);
  }
}

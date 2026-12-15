import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-request',
  imports: [RouterLink, FormsModule],
  templateUrl: './new-request.component.html'
})
export class NewRequestComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  submitted = false;
  request = {
    customer: '', contact: '', email: '', phone: '',
    origin: 'NBO', destination: '', departureDate: '',
    commodity: '', weight: 0, pieces: 0,
    aircraftPref: '', handling: [] as string[],
    notes: ''
  };

  handlingOptions = ['Temperature Controlled (PER)', 'Dangerous Goods (DGR)', 'Oversized / Out-of-Gauge', 'High-Value Cargo', 'Live Animals (AVI)', 'Pressurised / Cabin'];
  aircraftOptions = ['B787-8 Freighter (45 t)', 'B737-800F (23.9 t)', 'B737-300F (19.5 t)', 'No preference — optimise'];

  toggleHandling(h: string) {
    const i = this.request.handling.indexOf(h);
    if (i >= 0) this.request.handling.splice(i, 1); else this.request.handling.push(h);
  }

  submit() {
    this.submitted = true;
  }
}

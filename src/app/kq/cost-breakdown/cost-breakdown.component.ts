import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cost-breakdown',
  imports: [RouterLink, FormsModule],
  templateUrl: './cost-breakdown.component.html'
})
export class CostBreakdownComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  requestId = 'CR-2026-0142';
  editing = false;

  items = [
    { cat: 'Fuel', detail: 'B787-8F burn ~38,500 kg × USD 2.82/kg equiv.', amount: 48400, manual: false },
    { cat: 'Aircraft', detail: 'Airframe utilisation & maintenance reserve', amount: 12600, manual: false },
    { cat: 'Crew', detail: 'Flight + cabin crew, long-haul sector', amount: 12100, manual: false },
    { cat: 'Airport', detail: 'Landing + parking NBO & LHR (B787)', amount: 13770, manual: false },
    { cat: 'Handling', detail: 'Ground + cargo handling both ends', amount: 21400, manual: false },
    { cat: 'Navigation', detail: 'En-route & oceanic nav charges', amount: 14200, manual: false },
    { cat: 'Other', detail: 'PER cool-chain + special handling', amount: 4200, manual: false },
    { cat: 'Risk Allowance', detail: 'Contingency @ 5% (configurable)', amount: 4860, manual: true, note: 'Manual uplift approved by Finance' }
  ];

  get totalCost() { return this.items.reduce((s, i) => s + i.amount, 0); }

  fmt(n: number) { return 'USD ' + Math.round(n).toLocaleString('en-US'); }
}

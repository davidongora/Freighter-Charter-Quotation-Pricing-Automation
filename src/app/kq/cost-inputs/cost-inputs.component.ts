import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cost-inputs',
  imports: [RouterLink],
  templateUrl: './cost-inputs.component.html'
})
export class CostInputsComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  category = 'all';

  categories = ['all', 'Fuel', 'Airport & Landing', 'Ground Handling', 'Crew & Ops', 'Navigation', 'Other'];

  inputs = [
    { cat: 'Fuel', item: 'Jet A-1 — Nairobi (NBO)', value: 'USD 2.74 / gal', scope: 'Global index', effective: '08 Dec 2026', updated: '06:00 EAT', source: 'Fuel Supplier Feed', stale: false },
    { cat: 'Fuel', item: 'Jet A-1 — London Heathrow (LHR)', value: 'USD 2.91 / gal', scope: 'LHR into-plane', effective: '08 Dec 2026', updated: '06:00 EAT', source: 'Fuel Supplier Feed', stale: false },
    { cat: 'Airport & Landing', item: 'Landing + parking — NBO (B787)', value: 'USD 4,850', scope: 'Per movement', effective: '01 Jan 2027', updated: '02 Dec 2026', source: 'KQ Finance Sheet', stale: false },
    { cat: 'Airport & Landing', item: 'Landing + parking — LHR (B787)', value: 'USD 8,920', scope: 'Per movement', effective: '01 Jan 2027', updated: '02 Dec 2026', source: 'KQ Finance Sheet', stale: false },
    { cat: 'Ground Handling', item: 'Ramp + cargo handling — NBO', value: 'USD 6,400', scope: 'Per uplift', effective: '01 Oct 2026', updated: '28 Nov 2026', source: 'Swissport Contract', stale: false },
    { cat: 'Ground Handling', item: 'Ramp + cargo handling — LHR', value: 'USD 18,900', scope: 'Per uplift', effective: '01 Oct 2026', updated: '28 Nov 2026', source: 'Swissport Contract', stale: true },
    { cat: 'Crew & Ops', item: 'Flight crew — long-haul sector', value: 'USD 12,100', scope: 'Per sector', effective: '01 Jul 2026', updated: '15 Nov 2026', source: 'Crew Planning', stale: false },
    { cat: 'Navigation', item: 'En-route nav charges — EUR/NAT', value: 'EUR 3,180', scope: 'Per flight', effective: '01 Jan 2027', updated: '01 Dec 2026', source: 'Eurocontrol', stale: false },
    { cat: 'Other', item: 'PER cool-chain surcharge', value: 'USD 4,200', scope: 'Per charter', effective: '01 Sep 2026', updated: '20 Oct 2026', source: 'Commercial Policy', stale: false },
    { cat: 'Other', item: 'DGR handling surcharge', value: 'USD 6,800', scope: 'Per charter', effective: '01 Sep 2026', updated: '20 Oct 2026', source: 'Commercial Policy', stale: false }
  ];

  get filtered() {
    return this.category === 'all' ? this.inputs : this.inputs.filter(i => i.cat === this.category);
  }
}

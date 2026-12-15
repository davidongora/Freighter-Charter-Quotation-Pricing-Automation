import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-quotation-history',
  imports: [RouterLink, FormsModule],
  templateUrl: './quotation-history.component.html'
})
export class QuotationHistoryComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  search = '';
  outcome = 'all';

  quotes = [
    { no: 'KQ-CH-2026-8421', request: 'CR-2026-0142', customer: 'Maersk Air Cargo', route: 'NBO → LHR', amount: 'USD 118,500', margin: '18.6%', version: 'v2', issued: '09 Dec 2026', outcome: 'Pending', outcomeCls: 'bg-light-tertiary-container text-light-on-tertiary-container' },
    { no: 'KQ-CH-2026-8418', request: 'CR-2026-0141', customer: 'DHL Global Forwarding', route: 'NBO → DXB', amount: 'USD 86,500', margin: '21.2%', version: 'v1', issued: '08 Dec 2026', outcome: 'Sent', outcomeCls: 'bg-light-primary/10 text-light-primary' },
    { no: 'KQ-CH-2026-8405', request: 'CR-2026-0139', customer: 'Kuehne+Nagel', route: 'NBO → AMS', amount: 'USD 142,900', margin: '19.1%', version: 'v1', issued: '05 Dec 2026', outcome: 'Accepted', outcomeCls: 'bg-success/15 text-success' },
    { no: 'KQ-CH-2026-8398', request: 'CR-2026-0138', customer: 'Hellmann Worldwide', route: 'JNB → LHR', amount: 'USD 68,400', margin: '22.1%', version: 'v3', issued: '02 Dec 2026', outcome: 'Accepted', outcomeCls: 'bg-success/15 text-success' },
    { no: 'KQ-CH-2026-8391', request: 'CR-2026-0137', customer: 'Kintetsu World Express', route: 'NBO → NRT', amount: 'USD 204,300', margin: '16.8%', version: 'v1', issued: '01 Dec 2026', outcome: 'Rejected', outcomeCls: 'bg-light-error-container text-light-on-error-container' },
    { no: 'KQ-CH-2026-8384', request: 'CR-2026-0135', customer: 'DB Schenker', route: 'DXB → NBO', amount: 'USD 74,800', margin: '20.4%', version: 'v1', issued: '28 Nov 2026', outcome: 'Expired', outcomeCls: 'bg-light-surface-container-high text-light-on-surface-variant' }
  ];

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.quotes.filter(x =>
      (this.outcome === 'all' || x.outcome === this.outcome) &&
      (!q || [x.no, x.customer, x.route, x.request].join(' ').toLowerCase().includes(q))
    );
  }
}

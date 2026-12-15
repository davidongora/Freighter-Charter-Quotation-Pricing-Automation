import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customers',
  imports: [FormsModule],
  templateUrl: './customers.component.html'
})
export class CustomersComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  search = '';
  showForm = false;

  customers = [
    { company: 'Maersk Air Cargo', contact: 'L. van Dijk', email: 'l.vandijk@maersk.com', phone: '+31 10 555 0182', category: 'Global Forwarder', requests: 8, quotes: 11, lastActivity: '09 Dec 2026', ltv: 'USD 1.24M' },
    { company: 'DHL Global Forwarding', contact: 'S. Haddad', email: 's.haddad@dhl.com', phone: '+971 4 555 0119', category: 'Global Forwarder', requests: 12, quotes: 15, lastActivity: '08 Dec 2026', ltv: 'USD 2.08M' },
    { company: 'Kuehne+Nagel', contact: 'J. Meier', email: 'j.meier@kuehne-nagel.com', phone: '+49 40 555 0144', category: 'Global Forwarder', requests: 6, quotes: 7, lastActivity: '05 Dec 2026', ltv: 'USD 0.86M' },
    { company: 'Ceva Logistics', contact: 'R. Dupont', email: 'r.dupont@cevalogistics.com', phone: '+33 1 555 0177', category: '3PL', requests: 4, quotes: 5, lastActivity: '09 Dec 2026', ltv: 'USD 0.52M' },
    { company: 'Hellmann Worldwide', contact: 'P. Schmidt', email: 'p.schmidt@hellmann.com', phone: '+49 40 555 0123', category: 'Specialist', requests: 5, quotes: 6, lastActivity: '02 Dec 2026', ltv: 'USD 0.61M' },
    { company: 'Kintetsu World Express', contact: 'T. Yamamoto', email: 't.yamamoto@kwe.com', phone: '+81 3 555 0165', category: 'Express Specialist', requests: 3, quotes: 2, lastActivity: '01 Dec 2026', ltv: 'USD 0.38M' },
    { company: 'Panalpina', contact: 'C. Moreau', email: 'c.moreau@panalpina.com', phone: '+41 44 555 0131', category: 'Global Forwarder', requests: 7, quotes: 9, lastActivity: '28 Nov 2026', ltv: 'USD 0.97M' },
    { company: 'DB Schenker', contact: 'K. Weber', email: 'k.weber@dbschenker.com', phone: '+49 30 555 0156', category: 'Global Forwarder', requests: 9, quotes: 10, lastActivity: '28 Nov 2026', ltv: 'USD 1.15M' }
  ];

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.customers.filter(c => !q || [c.company, c.contact, c.email, c.category].join(' ').toLowerCase().includes(q));
  }
}

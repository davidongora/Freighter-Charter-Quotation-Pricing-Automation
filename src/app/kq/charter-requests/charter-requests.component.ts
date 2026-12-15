import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-charter-requests',
  imports: [RouterLink, FormsModule],
  templateUrl: './charter-requests.component.html'
})
export class CharterRequestsComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  filter = 'all';
  search = '';

  requests = [
    { id: 'CR-2026-0142', customer: 'Maersk Air Cargo', contact: 'L. van Dijk', origin: 'NBO', dest: 'LHR', weight: '38.5 t', date: '12 Dec 2026', priority: 'Urgent', priorityCls: 'bg-error text-on-error', officer: 'A. Otieno', status: 'In Costing', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container', stage: 2 },
    { id: 'CR-2026-0141', customer: 'DHL Global Forwarding', contact: 'S. Haddad', origin: 'NBO', dest: 'DXB', weight: '22.0 t', date: '14 Dec 2026', priority: 'High', priorityCls: 'bg-warning text-on-warning', officer: 'M. Kiptoo', status: 'Pricing Review', statusCls: 'bg-light-secondary-container text-light-on-secondary-container', stage: 4 },
    { id: 'CR-2026-0140', customer: 'Ceva Logistics', contact: 'R. Dupont', origin: 'NBO', dest: 'AMS', weight: '44.2 t', date: '18 Dec 2026', priority: 'Standard', priorityCls: 'bg-light-surface-container-high text-light-on-surface-variant', officer: 'Unassigned', status: 'Awaiting Approval', statusCls: 'bg-warning/15 text-warning', stage: 5 },
    { id: 'CR-2026-0139', customer: 'Kuehne+Nagel', contact: 'J. Meier', origin: 'NBO', dest: 'HKG', weight: '45.0 t', date: '22 Dec 2026', priority: 'Standard', priorityCls: 'bg-light-surface-container-high text-light-on-surface-variant', officer: 'A. Otieno', status: 'Sent to Customer', statusCls: 'bg-light-primary/10 text-light-primary', stage: 6 },
    { id: 'CR-2026-0138', customer: 'Hellmann Worldwide', contact: 'P. Schmidt', origin: 'JNB', dest: 'LHR', weight: '19.5 t', date: '09 Dec 2026', priority: 'Urgent', priorityCls: 'bg-error text-on-error', officer: 'M. Kiptoo', status: 'Won', statusCls: 'bg-success/15 text-success', stage: 7 },
    { id: 'CR-2026-0137', customer: 'Kintetsu World Express', contact: 'T. Yamamoto', origin: 'NBO', dest: 'NRT', weight: '31.0 t', date: '28 Dec 2026', priority: 'Standard', priorityCls: 'bg-light-surface-container-high text-light-on-surface-variant', officer: 'Unassigned', status: 'New', statusCls: 'bg-light-surface-container-highest text-light-on-surface', stage: 1 },
    { id: 'CR-2026-0136', customer: 'Panalpina', contact: 'C. Moreau', origin: 'NBO', dest: 'FRA', weight: '27.8 t', date: '05 Jan 2027', priority: 'High', priorityCls: 'bg-warning text-on-warning', officer: 'S. Wanjiru', status: 'Operational Assessment', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container', stage: 2 },
    { id: 'CR-2026-0135', customer: 'DB Schenker', contact: 'K. Weber', origin: 'DXB', dest: 'NBO', weight: '18.2 t', date: '11 Dec 2026', priority: 'Urgent', priorityCls: 'bg-error text-on-error', officer: 'M. Kiptoo', status: 'Lost', statusCls: 'bg-light-error-container text-light-on-error-container', stage: 7 }
  ];

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.requests.filter(r => {
      const matchFilter = this.filter === 'all' || r.status === this.filter || (this.filter === 'urgent' && r.priority === 'Urgent') || (this.filter === 'unassigned' && r.officer === 'Unassigned');
      const matchQ = !q || [r.id, r.customer, r.origin, r.dest, r.officer].join(' ').toLowerCase().includes(q);
      return matchFilter && matchQ;
    });
  }

  setFilter(f: string) { this.filter = f; }
}

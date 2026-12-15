import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-invoices',
  imports: [RouterLink, FormsModule],
  templateUrl: './invoices.component.html'
})
export class InvoicesComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  search = '';
  status = 'all';

  statuses = ['all', 'Paid', 'Pending', 'Overdue'];

  invoices = [
    { no: 'INV-2026-0118', charter: 'CR-2026-0138', quote: 'KQ-CH-2026-8398', customer: 'Hellmann Worldwide', route: 'JNB → LHR', amount: 'USD 68,400', status: 'Paid', statusCls: 'bg-success/15 text-success', issued: '15 Nov 2026', due: '15 Dec 2026', paidOn: '10 Dec 2026' },
    { no: 'INV-2026-0112', charter: 'CR-2026-0135', quote: 'KQ-CH-2026-8384', customer: 'DB Schenker', route: 'DXB → NBO', amount: 'USD 74,800', status: 'Pending', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container', issued: '01 Dec 2026', due: '31 Dec 2026', paidOn: '—' },
    { no: 'INV-2026-0104', charter: 'CR-2026-0130', quote: 'KQ-CH-2026-8355', customer: 'Panalpina', route: 'NBO → FRA', amount: 'USD 112,300', status: 'Paid', statusCls: 'bg-success/15 text-success', issued: '18 Nov 2026', due: '18 Dec 2026', paidOn: '02 Dec 2026' },
    { no: 'INV-2026-0096', charter: 'CR-2026-0126', quote: 'KQ-CH-2026-8341', customer: 'Ceva Logistics', route: 'NBO → CDG', amount: 'USD 91,700', status: 'Overdue', statusCls: 'bg-light-error-container text-light-on-error-container', issued: '28 Oct 2026', due: '27 Nov 2026', paidOn: '—' },
    { no: 'INV-2026-0091', charter: 'CR-2026-0121', quote: 'KQ-CH-2026-8328', customer: 'Kuehne+Nagel', route: 'NBO → AMS', amount: 'USD 139,400', status: 'Paid', statusCls: 'bg-success/15 text-success', issued: '10 Nov 2026', due: '10 Dec 2026', paidOn: '09 Dec 2026' },
    { no: 'INV-2026-0088', charter: 'CR-2026-0117', quote: 'KQ-CH-2026-8315', customer: 'DHL Global Forwarding', route: 'NBO → BOM', amount: 'USD 104,300', status: 'Pending', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container', issued: '20 Nov 2026', due: '20 Dec 2026', paidOn: '—' }
  ];

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.invoices.filter(i =>
      (this.status === 'all' || i.status === this.status) &&
      (!q || [i.no, i.customer, i.route, i.charter, i.quote].join(' ').toLowerCase().includes(q))
    );
  }

  countBy(s: string) { return this.invoices.filter(i => i.status === s).length; }

  get totals() {
    const sum = (s: string) => this.invoices.filter(i => i.status === s).reduce((t, i) => t + parseInt(i.amount.replace(/[^0-9]/g, '')), 0);
    return { paid: sum('Paid'), pending: sum('Pending'), overdue: sum('Overdue') };
  }

  fmt(n: number) { return 'USD ' + n.toLocaleString('en-US'); }
}

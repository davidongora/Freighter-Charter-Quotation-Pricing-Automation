import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-activity-trail',
  imports: [FormsModule],
  templateUrl: './activity-trail.component.html'
})
export class ActivityTrailComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  search = '';

  entries = [
    { time: '09 Dec 2026 · 14:05', user: 'Pricing Engine', action: 'Escalated quote to Approval Centre', record: 'KQ-CH-2026-8421', prev: '—', next: 'Margin 18.6% < 20% threshold', ip: 'system' },
    { time: '09 Dec 2026 · 11:20', user: 'A. Otieno', action: 'Updated pricing assumption', record: 'CR-2026-0142', prev: 'Margin 15%', next: 'Margin 18.6%', ip: '10.4.12.8' },
    { time: '09 Dec 2026 · 11:02', user: 'Pricing Engine', action: 'Generated cost breakdown', record: 'CR-2026-0142', prev: '—', next: 'USD 96,400', ip: 'system' },
    { time: '09 Dec 2026 · 10:15', user: 'Ops Desk', action: 'Completed operational assessment', record: 'CR-2026-0142', prev: 'Pending', next: 'Feasible', ip: '10.4.12.21' },
    { time: '09 Dec 2026 · 09:30', user: 'Finance (J. Mwangi)', action: 'Adjusted risk allowance', record: 'Cost Inputs', prev: 'USD 4,630', next: 'USD 4,860 (+5%)', ip: '10.4.14.3' },
    { time: '08 Dec 2026 · 16:44', user: 'M. Kiptoo', action: 'Approved quotation within authority', record: 'KQ-CH-2026-8418', prev: 'Pending', next: 'Approved', ip: '10.4.12.9' },
    { time: '08 Dec 2026 · 09:12', user: 'System', action: 'Quotation issued to customer', record: 'KQ-CH-2026-8418', prev: 'Draft', next: 'Sent', ip: 'system' },
    { time: '07 Dec 2026 · 13:27', user: 'S. Wanjiru', action: 'Created revised quotation v2', record: 'KQ-CH-2026-8398', prev: 'v1 USD 64,100', next: 'v2 USD 68,400', ip: '10.4.12.15' }
  ];

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.entries.filter(e => !q || [e.user, e.action, e.record].join(' ').toLowerCase().includes(q));
  }
}

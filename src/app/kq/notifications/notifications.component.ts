import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notifications',
  imports: [RouterLink],
  templateUrl: './notifications.component.html'
})
export class NotificationsComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  filter = 'all';

  notifications = [
    { type: 'Approval Required', typeCls: 'bg-warning/15 text-warning', msg: 'Quote KQ-CH-2026-8421 is below the 20% review threshold — Commercial Manager approval needed', ref: 'CR-2026-0142', time: '12 min ago', read: false, route: '/approvals' },
    { type: 'New Request', typeCls: 'bg-light-primary/10 text-light-primary', msg: 'New charter enquiry received from Kintetsu World Express — NBO → NRT, 31.0 t', ref: 'CR-2026-0143', time: '38 min ago', read: false, route: '/requests/CR-2026-0143' },
    { type: 'Cost Data', typeCls: 'bg-light-tertiary-container text-light-on-tertiary-container', msg: 'LHR ground handling contract flagged for review — affects 3 open quotations', ref: 'Cost Inputs', time: '1 h ago', read: false, route: '/cost-inputs' },
    { type: 'Customer Outcome', typeCls: 'bg-success/15 text-success', msg: 'Maersk Air Cargo accepted quotation KQ-CH-2026-8405 — USD 142,900', ref: 'KQ-CH-2026-8405', time: '3 h ago', read: true, route: '/quotation-history' },
    { type: 'Expiring Quote', typeCls: 'bg-warning/15 text-warning', msg: 'Quotation KQ-CH-2026-8391 expires in 48 hours — no customer response yet', ref: 'KQ-CH-2026-8391', time: '5 h ago', read: true, route: '/quotation-history' },
    { type: 'Schedule', typeCls: 'bg-light-surface-container-high text-light-on-surface-variant', msg: 'Proposed NBO–DXB charter overlaps scheduled freighter rotation — ops review requested', ref: 'CR-2026-0141', time: 'Yesterday', read: true, route: '/charter-schedule' }
  ];

  get filtered() {
    return this.filter === 'all' ? this.notifications : this.notifications.filter(n => n.type === this.filter || (!n.read && this.filter === 'unread'));
  }

  markAllRead() { this.notifications.forEach(n => n.read = true); }
}

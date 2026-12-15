import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-overview',
  imports: [RouterLink],
  templateUrl: './overview.component.html'
})
export class OverviewComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  kpis = [
    { label: 'Charter Requests', value: '34', delta: '+6 this week', tone: 'text-light-primary' },
    { label: 'Pending Quotations', value: '12', delta: '3 awaiting pricing', tone: 'text-light-tertiary' },
    { label: 'Awaiting Approval', value: '4', delta: '2 above floor margin', tone: 'text-warning' },
    { label: 'Won / Lost (Q3)', value: '18 / 11', delta: '62% conversion', tone: 'text-success' },
    { label: 'Avg Quote Turnaround', value: '11 min', delta: 'target < 15 min', tone: 'text-light-primary' },
    { label: 'Est. Revenue (Open)', value: 'USD 4.82M', delta: '+18.4% margin avg', tone: 'text-light-tertiary' }
  ];

  pipeline = [
    { stage: 'New Enquiries', count: 9, value: 'USD 1.9M' },
    { stage: 'In Costing', count: 7, value: 'USD 1.4M' },
    { stage: 'Pricing Review', count: 5, value: 'USD 0.9M' },
    { stage: 'Awaiting Approval', count: 4, value: 'USD 0.7M' },
    { stage: 'Sent to Customer', count: 6, value: 'USD 1.1M' },
    { stage: 'Won', count: 8, value: 'USD 1.6M' }
  ];

  recentRequests = [
    { id: 'CR-2026-0142', customer: 'Maersk Air Cargo', route: 'NBO → LHR', weight: '38.5 t', date: '12 Dec 2026', priority: 'Urgent', priorityCls: 'bg-error text-on-error', status: 'In Costing', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container' },
    { id: 'CR-2026-0141', customer: 'DHL Global Forwarding', route: 'NBO → DXB', weight: '22.0 t', date: '14 Dec 2026', priority: 'High', priorityCls: 'bg-warning text-on-warning', status: 'Pricing Review', statusCls: 'bg-light-secondary-container text-light-on-secondary-container' },
    { id: 'CR-2026-0140', customer: 'Ceva Logistics', route: 'NBO → AMS', weight: '44.2 t', date: '18 Dec 2026', priority: 'Standard', priorityCls: 'bg-light-surface-container-high text-light-on-surface-variant', status: 'Awaiting Approval', statusCls: 'bg-warning/15 text-warning' },
    { id: 'CR-2026-0139', customer: 'Kuehne+Nagel', route: 'NBO → HKG', weight: '45.0 t', date: '22 Dec 2026', priority: 'Standard', priorityCls: 'bg-light-surface-container-high text-light-on-surface-variant', status: 'Sent to Customer', statusCls: 'bg-light-primary/10 text-light-primary' },
    { id: 'CR-2026-0138', customer: 'Hellmann Worldwide', route: 'JNB → LHR', weight: '19.5 t', date: '09 Dec 2026', priority: 'Urgent', priorityCls: 'bg-error text-on-error', status: 'Won', statusCls: 'bg-success/15 text-success' }
  ];

  departures = [
    { flight: 'KQ-8812', route: 'NBO → LHR', aircraft: 'B787-8 Freighter', dep: 'Today 22:40 EAT', pax: 'Charter', status: 'Confirmed', statusCls: 'bg-success/15 text-success' },
    { flight: 'KQ-8814', route: 'NBO → AMS', aircraft: 'B787-8 Freighter', dep: 'Tomorrow 02:10 EAT', pax: 'Charter', status: 'Confirmed', statusCls: 'bg-success/15 text-success' },
    { flight: 'KQ-8704', route: 'NBO → DXB', aircraft: 'B737-800F', dep: '13 Dec 10:00 EAT', pax: 'Charter', status: 'Tentative', statusCls: 'bg-warning/15 text-warning' },
    { flight: 'KQ-8901', route: 'NBO → HKG', aircraft: 'B787-8 Freighter', dep: '16 Dec 16:30 EAT', pax: 'Charter', status: 'In Review', statusCls: 'bg-light-surface-container-high text-light-on-surface-variant' }
  ];

  alerts = [
    { type: 'Approval', msg: 'Quote KQ-CH-2026-8421 is 2.1% below commercial floor — VP sign-off required', time: '12 min ago' },
    { type: 'Cost Data', msg: 'Jet A-1 fuel price for AMS updated — 3 open quotations affected', time: '1 h ago' },
    { type: 'Customer', msg: 'Maersk Air Cargo accepted quotation KQ-CH-2026-8405 (USD 142,900)', time: '3 h ago' },
    { type: 'Schedule', msg: 'Proposed NBO–DXB charter overlaps scheduled freighter rotation', time: 'Yesterday' }
  ];
}

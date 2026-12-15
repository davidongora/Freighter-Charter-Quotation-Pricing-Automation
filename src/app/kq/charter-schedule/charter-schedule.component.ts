import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-charter-schedule',
  imports: [RouterLink],
  templateUrl: './charter-schedule.component.html'
})
export class CharterScheduleComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  view = 'week';

  days = [
    { date: 'Mon 08 Dec', entries: [
      { time: '02:10', flight: 'KQ-8814', route: 'NBO → AMS', aircraft: 'B787-8F', status: 'Confirmed', statusCls: 'bg-success/15 text-success' }
    ]},
    { date: 'Tue 09 Dec', entries: [
      { time: '10:00', flight: 'KQ-8704', route: 'NBO → DXB', aircraft: 'B737-800F', status: 'Tentative', statusCls: 'bg-warning/15 text-warning' }
    ]},
    { date: 'Wed 10 Dec', entries: [] },
    { date: 'Thu 11 Dec', entries: [
      { time: '16:30', flight: 'KQ-8901', route: 'NBO → HKG', aircraft: 'B787-8F', status: 'In Review', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container' },
      { time: '22:40', flight: 'KQ-8812', route: 'NBO → LHR', aircraft: 'B787-8F', status: 'Confirmed', statusCls: 'bg-success/15 text-success' }
    ]},
    { date: 'Fri 12 Dec', entries: [
      { time: '08:15', flight: 'KQ-8820', route: 'NBO → CAI', aircraft: 'B737-800F', status: 'Confirmed', statusCls: 'bg-success/15 text-success' }
    ]},
    { date: 'Sat 13 Dec', entries: [] },
    { date: 'Sun 14 Dec', entries: [] }
  ];

  conflicts = [
    { route: 'NBO → DXB', issue: 'Proposed charter overlaps scheduled freighter rotation KQ-8704 at 10:00 EAT', severity: 'High' },
    { route: 'NBO → HKG', issue: 'Requested departure 16:30 conflicts with crew duty window — ops reviewing', severity: 'Medium' }
  ];
}

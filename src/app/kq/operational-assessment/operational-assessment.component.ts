import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-operational-assessment',
  imports: [RouterLink],
  templateUrl: './operational-assessment.component.html'
})
export class OperationalAssessmentComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  aircraftOptions = [
    { code: 'B787-8 Freighter', payload: '45.0 t', range: '7,300 km', block: '8h 45m', feasible: true, note: 'Recommended — full payload, direct routing', badge: 'Feasible', badgeCls: 'bg-success/15 text-success' },
    { code: 'B737-800F', payload: '23.9 t', range: '4,500 km', block: '6h 10m', feasible: false, note: 'Payload insufficient for 38.5 t — requires split uplift', badge: 'Payload Short', badgeCls: 'bg-warning/15 text-warning' },
    { code: 'B737-300F', payload: '19.5 t', range: '2,900 km', block: '4h 40m', feasible: false, note: 'Range insufficient for NBO–LHR sector', badge: 'Range Short', badgeCls: 'bg-light-error-container text-light-on-error-container' }
  ];

  checks = [
    { label: 'Payload capability vs 38.5 t cargo', result: 'Pass', detail: 'B787-8 Freighter: 45.0 t structural payload', cls: 'text-success' },
    { label: 'Route distance NBO–LHR', result: 'Pass', detail: '6,840 km within 7,300 km max range', cls: 'text-success' },
    { label: 'Airport restrictions (LHR slot)', result: 'Pass', detail: 'Night freighter slot confirmed 22:40–06:20', cls: 'text-success' },
    { label: 'Crew duty & licence validity', result: 'Pass', detail: 'Two-sector rotation within FTL limits', cls: 'text-success' },
    { label: 'Temperature-controlled handling', result: 'Review', detail: 'PER-capable handler required at LHR — arrange with Swissport', cls: 'text-warning' },
    { label: 'Dangerous goods screening', result: 'Pending', detail: 'Awaiting shipper DGD documentation', cls: 'text-light-on-surface-variant' }
  ];

  remarks = 'Route is operationally feasible with B787-8 Freighter on direct NBO–LHR routing. Recommend securing LHR night slot by 10 Dec. Split-uplift via B737-800F is possible but adds ~18% block-time cost and second handling charge.';
}

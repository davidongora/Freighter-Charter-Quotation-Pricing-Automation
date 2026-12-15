/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-explicit-any, @angular-eslint/prefer-inject */
// @ts-nocheck
// Angular import
import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-shipments',
  imports: [RouterLink],
  templateUrl: './shipments.component.html',
  styleUrl: './shipments.component.scss'
})
export class ShipmentsComponent implements AfterViewInit {
  private loading = inject(LoadingService);

  constructor(private host: ElementRef<HTMLElement>) { this.loading.flash(900); }

  ngAfterViewInit(): void {
    const doc: any = this.host.nativeElement;
(function () {
      const shipments = {
        '706-48291034': {
          flight: 'KQ-8802',
          route: 'Nairobi (NBO) → London Heathrow (LHR)',
          status: 'In Flight • FL370',
          pct: 68,
          dep: 'DEP NBO 08:15 EAT',
          rem: '68% Complete • 2h 48m Remaining',
          eta: 'ETA LHR 14:00 GMT',
          aircraft: 'B787-8 • 5Y-KZB',
          weight: '38,400 kg • 12 PMC',
          temp: '+2.4°C (Optimal)',
          quote: 'KQ-CH-2026-8412',
          commodity: 'Fresh Cut Flowers (PER)',
          value: 'USD 148,200'
        },
        '706-91827364': {
          flight: 'KQ-8814',
          route: 'Nairobi (NBO) → Amsterdam Schiphol (AMS)',
          status: 'Landed • Beacon Active',
          pct: 100,
          dep: 'DEP NBO 02:10 EAT',
          rem: '100% Complete • Touchdown Confirmed',
          eta: 'ARR AMS 09:35 CET',
          aircraft: 'B787-8 • 5Y-KZA',
          weight: '42,100 kg • 14 PMC',
          temp: '+3.1°C (Optimal)',
          quote: 'KQ-CH-2026-8405',
          commodity: 'Horticulture & Avocados (PER)',
          value: 'USD 142,900'
        },
        '706-55102938': {
          flight: 'KQ-8704',
          route: 'Nairobi (NBO) → Dubai Al Maktoum (DXB)',
          status: 'In Flight • FL350',
          pct: 52,
          dep: 'DEP NBO 10:00 EAT',
          rem: '52% Complete • 2h 20m Remaining',
          eta: 'ETA DXB 15:55 GST',
          aircraft: 'B737-800F • 5Y-KQA',
          weight: '22,800 kg • 10 PAG',
          temp: '+18.5°C (Ambient)',
          quote: 'KQ-CH-2026-8418',
          commodity: 'E-Commerce & Pharmaceuticals',
          value: 'USD 86,500'
        },
        '706-33819204': {
          flight: 'KQ-8901',
          route: 'Nairobi (NBO) → Hong Kong (HKG)',
          status: 'Loading at NBO',
          pct: 15,
          dep: 'ETD NBO 16:30 EAT',
          rem: '15% Complete • Ramp Loading',
          eta: 'ETA HKG 08:40 HKT',
          aircraft: 'B787-8 • 5Y-KZC',
          weight: '44,000 kg • 14 PMC',
          temp: '+2.0°C (Pre-Cooled)',
          quote: 'KQ-CH-2026-8421',
          commodity: 'CEIV Pharma & Electronics',
          value: 'USD 189,600'
        }
      };

      function loadShipment(awb) {
        const s = shipments[awb] || shipments['706-48291034'];
        doc.querySelector('#trk-awb-code').textContent = `AWB ${awb} • FLIGHT ${s.flight}`;
        doc.querySelector('#trk-route').textContent = s.route;
        doc.querySelector('#trk-status-badge').textContent = s.status;
        doc.querySelector('#trk-progress-bar').style.width = `${s.pct}%`;
        doc.querySelector('#trk-origin-time').textContent = s.dep;
        doc.querySelector('#trk-progress-pct').textContent = s.rem;
        doc.querySelector('#trk-dest-eta').textContent = s.eta;
        doc.querySelector('#trk-aircraft').textContent = s.aircraft;
        doc.querySelector('#trk-weight').textContent = s.weight;
        doc.querySelector('#trk-temp').textContent = s.temp;
        doc.querySelector('#trk-quote').textContent = s.quote;
        doc.querySelector('#trk-commodity').textContent = s.commodity;
        doc.querySelector('#trk-value').textContent = s.value;

        doc.querySelectorAll('.awb-chip').forEach(btn => {
          const active = btn.getAttribute('data-awb') === awb;
          btn.classList.toggle('bg-light-primary', active);
          btn.classList.toggle('text-light-on-primary', active);
          btn.classList.toggle('border-light-primary', active);
          btn.classList.toggle('bg-light-surface-container-low', !active);
          btn.classList.toggle('text-light-on-surface', !active);
          btn.classList.toggle('border-light-outline-variant', !active);
        });
      }

      doc.querySelectorAll('.awb-chip').forEach(btn => {
        btn.addEventListener('click', function () {
          const awb = btn.getAttribute('data-awb');
          doc.querySelector('#awb-input').value = awb;
          loadShipment(awb);
        });
      });

      doc.querySelector('#awb-search-form').addEventListener('submit', function (e) {
        e.preventDefault();
        const val = doc.querySelector('#awb-input').value.trim();
        loadShipment(val);
      });
    })();
  }
}

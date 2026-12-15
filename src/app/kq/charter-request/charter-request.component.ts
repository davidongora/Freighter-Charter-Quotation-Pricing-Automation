/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-explicit-any, @angular-eslint/prefer-inject */
// @ts-nocheck
// Angular import
import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-charterrequest',
  imports: [RouterLink],
  templateUrl: './charter-request.component.html',
  styleUrl: './charter-request.component.scss'
})
export class CharterRequestComponent implements AfterViewInit {
  private loading = inject(LoadingService);

  constructor(private host: ElementRef<HTMLElement>) { this.loading.flash(900); }

  ngAfterViewInit(): void {
    const doc: any = this.host.nativeElement;
(function () {
      const destCosts = {
        LHR: { fuel: 48400, handling: 18900, nav: 14200, crew: 12100 },
        AMS: { fuel: 46800, handling: 17600, nav: 13800, crew: 11800 },
        FRA: { fuel: 44900, handling: 17200, nav: 13200, crew: 11400 },
        CDG: { fuel: 46100, handling: 18100, nav: 13500, crew: 11600 },
        DXB: { fuel: 26400, handling: 12400, nav: 8100, crew: 7900 },
        HKG: { fuel: 62500, handling: 22400, nav: 18600, crew: 15400 },
        BOM: { fuel: 33200, handling: 14100, nav: 9800, crew: 8900 },
        LOS: { fuel: 28900, handling: 13600, nav: 8900, crew: 8400 }
      };

      const originEl = doc.querySelector('#calc-origin');
      const destEl = doc.querySelector('#calc-dest');
      const aircraftEl = doc.querySelector('#calc-aircraft');
      const typeEl = doc.querySelector('#calc-type');
      const commodityEl = doc.querySelector('#calc-commodity');
      const weightEl = doc.querySelector('#calc-weight');
      const marginEl = doc.querySelector('#calc-margin');

      function fmt(n) {
        return 'USD ' + Math.round(n).toLocaleString('en-US');
      }

      function recalc() {
        const orig = originEl.value;
        const dest = destEl.value;
        const ac = aircraftEl.value;
        const tripMult = typeEl.value === 'roundtrip' ? 1.82 : 1.0;
        const comm = commodityEl.value;
        const weight = Number(weightEl.value);
        const marginPct = Number(marginEl.value);

        const maxKg = ac === 'B787-8' ? 45000 : (ac === 'B737-300F' ? 19500 : 23900);
        const clampedWeight = Math.min(weight, maxKg);
        const utilPct = ((clampedWeight / maxKg) * 100).toFixed(1);

        doc.querySelector('#calc-weight-label').textContent = `${clampedWeight.toLocaleString('en-US')} kg (${utilPct}%)`;
        doc.querySelector('#calc-margin-label').textContent = `${marginPct.toFixed(1)}%`;
        doc.querySelector('#calc-route-heading').textContent = `${orig} → ${dest}`;

        const base = destCosts[dest] || destCosts.LHR;
        const acMult = ac === 'B787-8' ? 1.45 : (ac === 'B737-300F' ? 0.88 : 1.0);
        const weightMult = 0.88 + (clampedWeight / maxKg) * 0.22;

        const fuel = base.fuel * acMult * weightMult * tripMult;
        const handling = base.handling * acMult * tripMult;
        const nav = base.nav * (ac === 'B787-8' ? 1.2 : 1.0) * tripMult;
        const crew = base.crew * tripMult;
        const special = comm === 'perishables' ? 4200 : (comm === 'pharma' ? 6800 : (comm === 'industrial' ? 3500 : 0));

        const totalCost = fuel + handling + nav + crew + special;
        const totalQuote = totalCost / (1 - marginPct / 100);
        const profit = totalQuote - totalCost;
        const ratePerKg = totalQuote / clampedWeight;

        doc.querySelector('#out-fuel').textContent = fmt(fuel);
        doc.querySelector('#out-handling').textContent = fmt(handling);
        doc.querySelector('#out-nav').textContent = fmt(nav);
        doc.querySelector('#out-crew').textContent = fmt(crew);
        doc.querySelector('#out-special').textContent = fmt(special);
        doc.querySelector('#out-total').textContent = fmt(totalQuote);
        doc.querySelector('#out-profit').textContent = fmt(profit);
        doc.querySelector('#out-rate-per-kg').textContent = `USD ${ratePerKg.toFixed(2)} / kg`;

        const pill = doc.querySelector('#calc-status-pill');
        const note = doc.querySelector('#calc-governance-note');
        if (marginPct >= 15) {
          pill.textContent = 'Floor Approved';
          pill.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success text-on-success font-label text-label-sm';
          note.textContent = 'Meets KQ Commercial Floor (15.0% minimum) — Auto-approval eligible.';
          note.className = 'font-body text-body-sm text-success';
        } else {
          pill.textContent = 'VP Sign-Off Req.';
          pill.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning text-on-warning font-label text-label-sm';
          note.textContent = 'Below 15.0% Commercial Floor — Commercial Director approval required.';
          note.className = 'font-body text-body-sm text-warning';
        }
      }

      [originEl, destEl, aircraftEl, typeEl, commodityEl, weightEl, marginEl].forEach(el => {
        el.addEventListener('change', recalc);
        el.addEventListener('input', recalc);
      });

      doc.querySelector('#issue-quote-btn').addEventListener('click', function () {
        doc.querySelector('#quote-issued-banner').classList.remove('hidden');
      });

      recalc();
    })();
  }
}

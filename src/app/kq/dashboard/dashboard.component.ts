/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-explicit-any, @angular-eslint/prefer-inject */
// @ts-nocheck
// Angular import
import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements AfterViewInit {
  private loading = inject(LoadingService);

  constructor(private host: ElementRef<HTMLElement>) { this.loading.flash(900); }

  ngAfterViewInit(): void {
    const doc: any = this.host.nativeElement;
(function () {
      const periods = {
        '30d': { rev: 'USD 4.82M', conv: '64.2%', margin: '+19.4%', util: '84.6%' },
        'q3': { rev: 'USD 13.9M', conv: '61.8%', margin: '+18.9%', util: '82.1%' },
        'ytd': { rev: 'USD 48.6M', conv: '63.5%', margin: '+19.2%', util: '83.9%' }
      };

      doc.querySelectorAll('.an-period-btn').forEach(btn => {
        btn.addEventListener('click', function () {
          const p = periods[btn.getAttribute('data-period')] || periods['30d'];
          doc.querySelector('#an-revenue').textContent = p.rev;
          doc.querySelector('#an-conversion').textContent = p.conv;
          doc.querySelector('#an-margin').textContent = p.margin;
          doc.querySelector('#an-util').textContent = p.util;

          doc.querySelectorAll('.an-period-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('bg-light-surface-container-low', !active);
            b.classList.toggle('text-light-on-surface', !active);
          });
        });
      });
    })();
  }
}

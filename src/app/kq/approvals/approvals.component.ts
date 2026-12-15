/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-explicit-any, @angular-eslint/prefer-inject */
// @ts-nocheck
// Angular import
import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-approvals',
  imports: [RouterLink],
  templateUrl: './approvals.component.html',
  styleUrl: './approvals.component.scss'
})
export class ApprovalsComponent implements AfterViewInit {
  private loading = inject(LoadingService);

  constructor(private host: ElementRef<HTMLElement>) { this.loading.flash(900); }

  ngAfterViewInit(): void {
    const doc: any = this.host.nativeElement;
(function () {
      const filterBtns = doc.querySelectorAll('.gov-filter-btn');
      const rows = doc.querySelectorAll('.gov-row');
      const auditList = doc.querySelector('#audit-log-list');
      const pendingKpi = doc.querySelector('#kpi-pending');

      function updatePendingCount() {
        const count = doc.querySelectorAll('.gov-row[data-status="pending"]').length;
        if (pendingKpi) pendingKpi.textContent = String(count);
      }

      function addAuditEntry(quoteId, action, margin) {
        if (!auditList) return;
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between gap-4 py-2 border-b border-light-outline-variant';
        li.innerHTML = `
          <div class="flex flex-col">
            <span class="font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">${quoteId} • ${action} by Commercial Director</span>
            <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Exception resolved at ${margin} net margin</span>
          </div>
          <span class="font-mono text-mono-sm text-light-primary shrink-0" data-design-text-token="mono-sm">Just now</span>
        `;
        auditList.prepend(li);
      }

      filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
          const filter = btn.getAttribute('data-filter');
          filterBtns.forEach(b => {
            const active = b === btn;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('bg-light-surface-container-low', !active);
            b.classList.toggle('text-light-on-surface', !active);
          });
          rows.forEach(row => {
            const st = row.getAttribute('data-status');
            row.classList.toggle('hidden', filter !== 'all' && st !== filter);
          });
        });
      });

      doc.querySelectorAll('.approve-btn').forEach(btn => {
        btn.addEventListener('click', function () {
          const row = btn.closest('.gov-row');
          if (!row) return;
          row.setAttribute('data-status', 'approved');
          const status = row.querySelector('.row-status');
          if (status) {
            status.textContent = 'Director Approved';
            status.className = 'row-status px-2.5 py-0.5 rounded-full bg-success text-on-success font-label text-label-sm';
          }
          const actions = row.querySelector('.row-actions');
          if (actions) actions.remove();
          addAuditEntry(row.getAttribute('data-quote-id'), 'Approved', row.getAttribute('data-margin'));
          updatePendingCount();
        });
      });

      doc.querySelectorAll('.reject-btn').forEach(btn => {
        btn.addEventListener('click', function () {
          const row = btn.closest('.gov-row');
          if (!row) return;
          row.setAttribute('data-status', 'rejected');
          const status = row.querySelector('.row-status');
          if (status) {
            status.textContent = 'Rejected';
            status.className = 'row-status px-2.5 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm';
          }
          const actions = row.querySelector('.row-actions');
          if (actions) actions.remove();
          addAuditEntry(row.getAttribute('data-quote-id'), 'Rejected', row.getAttribute('data-margin'));
          updatePendingCount();
        });
      });
    })();
  }
}

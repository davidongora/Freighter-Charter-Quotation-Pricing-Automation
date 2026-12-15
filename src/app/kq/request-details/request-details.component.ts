import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-request-details',
  imports: [RouterLink, FormsModule],
  templateUrl: './request-details.component.html'
})
export class RequestDetailsComponent {
  private loading = inject(LoadingService);
  requestId = '';

  stages = ['Received', 'Operational Assessment', 'Costing', 'Pricing', 'Approval', 'Quotation Sent', 'Outcome'];
  currentStage = 3;

  checklist = [
    { task: 'Customer requirements confirmed', done: true },
    { task: 'Aircraft suitability assessed', done: true },
    { task: 'Payload & route validated', done: true },
    { task: 'Cost inputs consolidated', done: true },
    { task: 'Pricing scenario selected', done: false },
    { task: 'Commercial approval obtained', done: false },
    { task: 'Quotation issued to customer', done: false }
  ];

  timeline = [
    { time: '09 Dec 2026 · 08:42', user: 'System', action: 'Charter request CR-2026-0142 received via partner portal' },
    { time: '09 Dec 2026 · 08:45', user: 'A. Otieno', action: 'Assigned as charter officer; priority set to Urgent' },
    { time: '09 Dec 2026 · 10:15', user: 'Ops Desk', action: 'Operational assessment completed — B787-8 Freighter feasible, payload 38.5 t OK' },
    { time: '09 Dec 2026 · 11:02', user: 'Pricing Engine', action: 'Cost breakdown generated — total operating cost USD 96,400' },
    { time: '09 Dec 2026 · 11:20', user: 'A. Otieno', action: 'Pricing simulator run — recommended quote USD 118,500 @ 18.6% margin' },
    { time: '09 Dec 2026 · 14:05', user: 'System', action: 'Escalated to Approval Centre — margin below 20% target review threshold' }
  ];

  documents = [
    { name: 'Customer LOI — Maersk Air Cargo.pdf', size: '248 KB', date: '09 Dec' },
    { name: 'Cargo Manifest Draft.xlsx', size: '64 KB', date: '09 Dec' },
    { name: 'Cost Breakdown CR-2026-0142.pdf', size: '112 KB', date: '09 Dec' }
  ];

  linked = [
    { label: 'Operational Assessment', desc: 'Feasible — B787-8 Freighter, 2 alternates', route: '/operational-assessment' },
    { label: 'Cost Breakdown', desc: 'USD 96,400 total operating cost', route: '/cost-breakdown' },
    { label: 'Pricing Simulator', desc: '3 scenarios modelled', route: '/pricing-simulator' },
    { label: 'Scenario Comparison', desc: 'Option C recommended (+22k profit)', route: '/scenarios' },
    { label: 'Approval Centre', desc: 'Awaiting Commercial Manager review', route: '/approvals' },
    { label: 'Quotation Builder', desc: 'Draft quote not yet generated', route: '/quotation-builder' }
  ];

  comments = [
    { user: 'A. Otieno', time: '09 Dec 14:10', text: 'Customer needs uplift before 20 Dec — flagged urgent. Fuel hedge at current index still favourable.' },
    { user: 'M. Kiptoo (Ops)', time: '09 Dec 15:22', text: 'Crew duty limits OK for NBO-LHR-AMS rotation. Airport slot at LHR confirmed for 12 Dec 22:40.' }
  ];

  newComment = '';

  constructor(route: ActivatedRoute) {
    this.loading.flash(900);
    this.requestId = route.snapshot.paramMap.get('id') || 'CR-2026-0142';
  }

  addComment() {
    if (!this.newComment.trim()) return;
    this.comments.push({ user: 'You', time: 'Just now', text: this.newComment.trim() });
    this.newComment = '';
  }
}

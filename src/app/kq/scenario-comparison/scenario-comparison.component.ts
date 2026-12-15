import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-scenario-comparison',
  imports: [RouterLink],
  templateUrl: './scenario-comparison.component.html'
})
export class ScenarioComparisonComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  scenarios = [
    {
      name: 'Option A — Direct B787-8F',
      tag: 'Recommended',
      aircraft: 'B787-8 Freighter',
      route: 'NBO → LHR direct',
      payload: '38.5 t',
      cost: 96400, quote: 118500, profit: 22100, margin: 18.6,
      feasibility: 'Feasible', feasCls: 'text-success',
      notes: 'Best margin; direct routing; night slot confirmed'
    },
    {
      name: 'Option B — B737-800F Split',
      tag: 'Alternative',
      aircraft: '2× B737-800F',
      route: 'NBO → LHR via AMS',
      payload: '38.5 t (split)',
      cost: 88900, quote: 112000, profit: 23100, margin: 20.6,
      feasibility: 'Conditional', feasCls: 'text-warning',
      notes: 'Lower cost but 2 handling charges; +14h transit time'
    },
    {
      name: 'Option C — Premium Urgent',
      tag: 'Premium',
      aircraft: 'B787-8 Freighter',
      route: 'NBO → LHR direct + priority',
      payload: '38.5 t',
      cost: 101200, quote: 129900, profit: 28700, margin: 22.1,
      feasibility: 'Feasible', feasCls: 'text-success',
      notes: 'Highest profit; justified by urgent customer deadline'
    }
  ];

  selected = 'Option C — Premium Urgent';

  fmt(n: number) { return 'USD ' + Math.round(n).toLocaleString('en-US'); }

  select(name: string) { this.selected = name; }
}

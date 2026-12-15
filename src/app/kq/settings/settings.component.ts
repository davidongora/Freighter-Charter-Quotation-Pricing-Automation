import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  imports: [FormsModule],
  templateUrl: './settings.component.html'
})
export class SettingsComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  profile = { name: 'A. Otieno', email: 'a.otieno@kenya-airways.com', role: 'Charter Officer', team: 'Commercial Cargo — Charter Desk' };
  prefs = { quoteAlerts: true, approvalAlerts: true, costStaleAlerts: true, weeklyDigest: false };
  saved = false;

  save() { this.saved = true; setTimeout(() => this.saved = false, 2500); }
}

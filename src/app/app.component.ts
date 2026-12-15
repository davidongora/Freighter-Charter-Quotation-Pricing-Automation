// Angular import
import { Component, OnDestroy, inject } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';

// project import
import { SpinnerComponent } from './theme/shared/components/spinner/spinner.component';
import { KqLoaderComponent } from './theme/shared/components/loader/loader.component';
import { LoadingService } from './core/loading.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [RouterOutlet, SpinnerComponent, KqLoaderComponent]
})
export class AppComponent implements OnDestroy {
  title = 'KQ Cargo SkyQuote';

  private router = inject(Router);
  private loading = inject(LoadingService);
  private sub: Subscription;

  constructor() {
    this.sub = this.router.events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        this.loading.show();
      } else if (e instanceof NavigationEnd || e instanceof NavigationError || e instanceof NavigationCancel) {
        this.loading.hide();
      }
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}

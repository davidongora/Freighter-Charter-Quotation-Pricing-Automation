import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private pending = 0;
  private minTimer: ReturnType<typeof setTimeout> | null = null;
  readonly visible = signal(false);

  show() {
    this.pending++;
    this.visible.set(true);
  }

  hide() {
    this.pending = Math.max(0, this.pending - 1);
    if (this.pending === 0 && !this.minTimer) {
      this.minTimer = setTimeout(() => {
        this.minTimer = null;
        if (this.pending === 0) {
          this.visible.set(false);
        }
      }, 450);
    }
  }

  /** Show the loader for a fixed duration — handy for simulated data fetches. */
  flash(ms = 900) {
    this.show();
    setTimeout(() => this.hide(), ms);
  }
}

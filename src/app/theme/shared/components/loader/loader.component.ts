import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-kq-loader',
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class KqLoaderComponent implements AfterViewInit, OnDestroy {
  readonly loading = inject(LoadingService);
  private host = inject(ElementRef<HTMLElement>);
  private rafId = 0;

  ngAfterViewInit(): void {
    const pctEl = this.host.nativeElement.querySelector('#kq-loader-pct') as HTMLElement | null;
    if (!pctEl) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      pctEl.textContent = '65%';
      return;
    }
    const duration = 3200;
    const start = performance.now();
    const tick = (now: number) => {
      if (this.loading.visible()) {
        const elapsed = (now - start) % duration;
        const progress = Math.min(100, Math.round((elapsed / (duration * 0.85)) * 100));
        pctEl.textContent = `${progress}%`;
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
  }
}

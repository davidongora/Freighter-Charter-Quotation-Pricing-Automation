/* eslint-disable @typescript-eslint/ban-ts-comment, @angular-eslint/prefer-inject */
// @ts-nocheck
// Angular import
import { Component, ElementRef, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-quotation',
  imports: [],
  templateUrl: './quotation.component.html',
  styleUrl: './quotation.component.scss'
})
export class QuotationComponent {
  private loading = inject(LoadingService);

  constructor(private host: ElementRef<HTMLElement>) { this.loading.flash(900); }
}

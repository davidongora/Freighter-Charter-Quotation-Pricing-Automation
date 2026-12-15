/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-explicit-any, @angular-eslint/prefer-inject */
// @ts-nocheck
// Angular import
import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoadingService } from 'src/app/core/loading.service';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements AfterViewInit {
  private loading = inject(LoadingService);

  constructor(private host: ElementRef<HTMLElement>) { this.loading.flash(900); }

  ngAfterViewInit(): void {
    const doc: any = this.host.nativeElement;
(function () {
      const canvas = doc.querySelector('#kq-flight-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Kenya Airways Cargo Hub & Charter Destinations (normalized 0..1 coordinates)
      const airports = [
        { code: 'NBO', city: 'Nairobi Hub', nx: 0.62, ny: 0.58, isHub: true, price: 'HUB', block: '0h 00m', aircraft: 'B787-8F', payload: '45.0 t', margin: '+18.4%' },
        { code: 'LHR', city: 'London', nx: 0.44, ny: 0.18, isHub: false, price: 'USD 148,200', block: '8h 45m', aircraft: 'B787-8 Freighter', payload: '45.0 Tonnes', margin: '+18.4%' },
        { code: 'AMS', city: 'Amsterdam', nx: 0.50, ny: 0.21, isHub: false, price: 'USD 142,900', block: '8h 25m', aircraft: 'B787-8 Freighter', payload: '44.2 Tonnes', margin: '+19.1%' },
        { code: 'FRA', city: 'Frankfurt', nx: 0.55, ny: 0.25, isHub: false, price: 'USD 138,600', block: '8h 05m', aircraft: 'B787-8 Freighter', payload: '43.5 Tonnes', margin: '+18.8%' },
        { code: 'CDG', city: 'Paris', nx: 0.47, ny: 0.28, isHub: false, price: 'USD 141,200', block: '8h 20m', aircraft: 'B787-8 Freighter', payload: '44.0 Tonnes', margin: '+18.5%' },
        { code: 'BRU', city: 'Brussels', nx: 0.43, ny: 0.27, isHub: false, price: 'USD 139,400', block: '8h 15m', aircraft: 'B737-800F', payload: '23.9 Tonnes', margin: '+17.8%' },
        { code: 'CAI', city: 'Cairo', nx: 0.59, ny: 0.37, isHub: false, price: 'USD 64,200', block: '4h 30m', aircraft: 'B737-800F', payload: '23.9 Tonnes', margin: '+21.5%' },
        { code: 'DXB', city: 'Dubai', nx: 0.72, ny: 0.38, isHub: false, price: 'USD 86,500', block: '4h 55m', aircraft: 'B737-800F', payload: '23.9 Tonnes', margin: '+21.2%' },
        { code: 'SHJ', city: 'Sharjah', nx: 0.76, ny: 0.41, isHub: false, price: 'USD 84,100', block: '4h 50m', aircraft: 'B737-800F', payload: '23.9 Tonnes', margin: '+20.9%' },
        { code: 'JED', city: 'Jeddah', nx: 0.66, ny: 0.43, isHub: false, price: 'USD 74,800', block: '4h 10m', aircraft: 'B737-800F', payload: '22.5 Tonnes', margin: '+20.4%' },
        { code: 'BOM', city: 'Mumbai', nx: 0.81, ny: 0.48, isHub: false, price: 'USD 104,300', block: '6h 15m', aircraft: 'B787-8 Freighter', payload: '42.0 Tonnes', margin: '+18.9%' },
        { code: 'SIN', city: 'Singapore', nx: 0.88, ny: 0.62, isHub: false, price: 'USD 168,400', block: '9h 45m', aircraft: 'B787-8 Freighter', payload: '45.0 Tonnes', margin: '+17.4%' },
        { code: 'CAN', city: 'Guangzhou', nx: 0.87, ny: 0.36, isHub: false, price: 'USD 182,500', block: '10h 50m', aircraft: 'B787-8 Freighter', payload: '45.0 Tonnes', margin: '+17.1%' },
        { code: 'HKG', city: 'Hong Kong', nx: 0.93, ny: 0.43, isHub: false, price: 'USD 189,600', block: '11h 10m', aircraft: 'B787-8 Freighter', payload: '45.0 Tonnes', margin: '+16.7%' },
        { code: 'JNB', city: 'Johannesburg', nx: 0.60, ny: 0.85, isHub: false, price: 'USD 68,400', block: '4h 05m', aircraft: 'B737-800F', payload: '23.9 Tonnes', margin: '+22.1%' },
        { code: 'DAR', city: 'Dar es Salaam', nx: 0.66, ny: 0.70, isHub: false, price: 'USD 34,900', block: '1h 25m', aircraft: 'B737-300F', payload: '19.5 Tonnes', margin: '+23.4%' },
        { code: 'EBB', city: 'Entebbe', nx: 0.56, ny: 0.62, isHub: false, price: 'USD 31,200', block: '1h 15m', aircraft: 'B737-300F', payload: '19.5 Tonnes', margin: '+24.0%' },
        { code: 'LOS', city: 'Lagos', nx: 0.45, ny: 0.60, isHub: false, price: 'USD 79,200', block: '5h 10m', aircraft: 'B737-800F', payload: '23.9 Tonnes', margin: '+19.6%' }
      ];

      let width = 0;
      let height = 0;
      let dpr = 1;
      const flights = [];
      const landingLights = [];
      let hoveredAirport = null;

      function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function getPos(ap) {
        // Keep routes centered nicely in the hero, biased slightly right on wide screens
        return {
          x: ap.nx * width,
          y: ap.ny * height
        };
      }

      function spawnFlight(targetCode) {
        const origin = airports[0]; // NBO
        const destinations = airports.slice(1);
        const dest = targetCode
          ? destinations.find(a => a.code === targetCode) || destinations[0]
          : destinations[Math.floor(Math.random() * destinations.length)];

        const p0 = getPos(origin);
        const p2 = getPos(dest);
        const mx = (p0.x + p2.x) * 0.5;
        const my = (p0.y + p2.y) * 0.5;
        const dx = p2.x - p0.x;
        const dy = p2.y - p0.y;
        const dist = Math.hypot(dx, dy) || 1;
        // Curved great-circle arc control point
        const curveOffset = Math.min(110, dist * 0.28) * (p2.x >= p0.x ? -1 : 1);
        const cx = mx - (dy / dist) * curveOffset;
        const cy = my + (dx / dist) * curveOffset - 25;

        flights.push({
          origin,
          dest,
          p0,
          c: { x: cx, y: cy },
          p2,
          t: 0,
          speed: 0.0032 + Math.random() * 0.0018,
          trail: []
        });
      }

      function triggerLandingLight(ap) {
        const pos = getPos(ap);
        landingLights.push({
          x: pos.x,
          y: pos.y,
          code: ap.code,
          city: ap.city,
          price: ap.price,
          progress: 0,
          maxRadius: 68
        });

        // Update live telemetry card on landing
        const routeEl = doc.querySelector('#live-route-title');
        const aircraftEl = doc.querySelector('#live-aircraft');
        const payloadEl = doc.querySelector('#live-payload');
        const blockEl = doc.querySelector('#live-block');
        const priceEl = doc.querySelector('#live-quote-price');
        const cityEl = doc.querySelector('#live-touchdown-city');
        const pillEl = doc.querySelector('#live-arrival-pill');

        if (routeEl) routeEl.textContent = `NBO → ${ap.code}`;
        if (aircraftEl) aircraftEl.textContent = ap.aircraft;
        if (payloadEl) payloadEl.textContent = ap.payload;
        if (blockEl) blockEl.textContent = ap.block;
        if (priceEl) priceEl.textContent = ap.price;
        if (cityEl) cityEl.textContent = `${ap.city} (${ap.code})`;
        if (pillEl) {
          const span = pillEl.querySelector('span');
          if (span) span.textContent = `${ap.margin} Margin`;
        }
      }

      function bezierPoint(p0, c, p2, t) {
        const inv = 1 - t;
        return {
          x: inv * inv * p0.x + 2 * inv * t * c.x + t * t * p2.x,
          y: inv * inv * p0.y + 2 * inv * t * c.y + t * t * p2.y
        };
      }

      function bezierAngle(p0, c, p2, t) {
        const dx = 2 * (1 - t) * (c.x - p0.x) + 2 * t * (p2.x - c.x);
        const dy = 2 * (1 - t) * (c.y - p0.y) + 2 * t * (p2.y - c.y);
        return Math.atan2(dy, dx);
      }

      function drawPlane(x, y, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Subtle crimson glow behind aircraft
        ctx.fillStyle = 'rgba(200, 16, 46, 0.16)';
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();

        // Crisp cargo aircraft silhouette pointing right (+X)
        ctx.fillStyle = '#C8102E';
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(3, -2);
        ctx.lineTo(-3, -10);
        ctx.lineTo(-5, -10);
        ctx.lineTo(-2, -2);
        ctx.lineTo(-8, -1.5);
        ctx.lineTo(-10, -4.5);
        ctx.lineTo(-11.5, -4.5);
        ctx.lineTo(-10, 0);
        ctx.lineTo(-11.5, 4.5);
        ctx.lineTo(-10, 4.5);
        ctx.lineTo(-8, 1.5);
        ctx.lineTo(-2, 2);
        ctx.lineTo(-5, 10);
        ctx.lineTo(-3, 10);
        ctx.lineTo(3, 2);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      function draw() {
        ctx.clearRect(0, 0, width, height);

        // Subtle aviation coordinate grid
        ctx.strokeStyle = 'rgba(200, 16, 46, 0.045)';
        ctx.lineWidth = 1;
        const gridStep = 64;
        for (let gx = 0; gx < width; gx += gridStep) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
          ctx.stroke();
        }
        for (let gy = 0; gy < height; gy += gridStep) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(width, gy);
          ctx.stroke();
        }

        // Draw static faint route arcs from NBO to all destinations
        const hubPos = getPos(airports[0]);
        airports.slice(1).forEach(ap => {
          const destPos = getPos(ap);
          const mx = (hubPos.x + destPos.x) * 0.5;
          const my = (hubPos.y + destPos.y) * 0.5;
          const dx = destPos.x - hubPos.x;
          const dy = destPos.y - hubPos.y;
          const dist = Math.hypot(dx, dy) || 1;
          const curveOffset = Math.min(110, dist * 0.28) * (destPos.x >= hubPos.x ? -1 : 1);
          const cx = mx - (dy / dist) * curveOffset;
          const cy = my + (dx / dist) * curveOffset - 25;

          ctx.save();
          ctx.setLineDash([4, 6]);
          ctx.strokeStyle = hoveredAirport && hoveredAirport.code === ap.code
            ? 'rgba(200, 16, 46, 0.45)'
            : 'rgba(200, 16, 46, 0.14)';
          ctx.lineWidth = hoveredAirport && hoveredAirport.code === ap.code ? 1.8 : 1;
          ctx.beginPath();
          ctx.moveTo(hubPos.x, hubPos.y);
          ctx.quadraticCurveTo(cx, cy, destPos.x, destPos.y);
          ctx.stroke();
          ctx.restore();
        });

        // Draw destination landing lights (runway illumination bursts)
        for (let i = landingLights.length - 1; i >= 0; i--) {
          const light = landingLights[i];
          light.progress += 0.018;
          if (light.progress >= 1) {
            landingLights.splice(i, 1);
            continue;
          }

          const alpha = 1 - light.progress;
          const r1 = light.maxRadius * light.progress;
          const r2 = light.maxRadius * 0.55 * light.progress;

          // Warm radial touchdown illumination
          const grad = ctx.createRadialGradient(light.x, light.y, 2, light.x, light.y, r1);
          grad.addColorStop(0, `rgba(255, 77, 79, ${0.42 * alpha})`);
          grad.addColorStop(0.5, `rgba(200, 16, 46, ${0.22 * alpha})`);
          grad.addColorStop(1, 'rgba(200, 16, 46, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(light.x, light.y, r1, 0, Math.PI * 2);
          ctx.fill();

          // Crisp outer beacon ring
          ctx.strokeStyle = `rgba(200, 16, 46, ${0.75 * alpha})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(light.x, light.y, r1, 0, Math.PI * 2);
          ctx.stroke();

          // Inner amber-white runway flash
          ctx.strokeStyle = `rgba(255, 180, 0, ${0.85 * alpha})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(light.x, light.y, r2, 0, Math.PI * 2);
          ctx.stroke();

          // Touchdown quote pill floating above destination
          ctx.save();
          ctx.globalAlpha = Math.min(1, alpha * 1.4);
          const label = `LANDED • ${light.price}`;
          ctx.font = '600 11px "Source Code Pro", monospace';
          const tw = ctx.measureText(label).width + 16;
          const lx = light.x - tw / 2;
          const ly = light.y - 26 - light.progress * 18;
          ctx.fillStyle = '#C8102E';
          ctx.beginPath();
          ctx.roundRect(lx, ly, tw, 22, 11);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(label, light.x, ly + 11);
          ctx.restore();
        }

        // Draw airport nodes
        airports.forEach(ap => {
          const pos = getPos(ap);
          const isHovered = hoveredAirport && hoveredAirport.code === ap.code;

          // Node halo
          ctx.fillStyle = ap.isHub ? 'rgba(200, 16, 46, 0.16)' : 'rgba(200, 16, 46, 0.08)';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, ap.isHub ? 14 : (isHovered ? 12 : 8), 0, Math.PI * 2);
          ctx.fill();

          // Node core
          ctx.fillStyle = ap.isHub ? '#C8102E' : '#FFFFFF';
          ctx.strokeStyle = '#C8102E';
          ctx.lineWidth = ap.isHub ? 2.5 : 2;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, ap.isHub ? 6 : 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // IATA Code Label
          ctx.font = '600 11px "Source Code Pro", monospace';
          ctx.fillStyle = ap.isHub ? '#C8102E' : '#281717';
          ctx.textAlign = 'center';
          ctx.fillText(ap.code, pos.x, pos.y + 19);
        });

        // Update & draw flying planes
        for (let i = flights.length - 1; i >= 0; i--) {
          const f = flights[i];
          f.t += f.speed;
          const pos = bezierPoint(f.p0, f.c, f.p2, Math.min(1, f.t));
          const angle = bezierAngle(f.p0, f.c, f.p2, Math.min(1, f.t));

          f.trail.push(pos);
          if (f.trail.length > 28) f.trail.shift();

          // Draw fading contrail
          if (f.trail.length > 1) {
            for (let j = 1; j < f.trail.length; j++) {
              const alpha = (j / f.trail.length) * 0.55;
              ctx.strokeStyle = `rgba(200, 16, 46, ${alpha})`;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(f.trail[j - 1].x, f.trail[j - 1].y);
              ctx.lineTo(f.trail[j].x, f.trail[j].y);
              ctx.stroke();
            }
          }

          drawPlane(pos.x, pos.y, angle);

          if (f.t >= 1) {
            triggerLandingLight(f.dest);
            flights.splice(i, 1);
            if (flights.length < 7 && !prefersReducedMotion) {
              spawnFlight();
            }
          }
        }

        if (!prefersReducedMotion) {
          requestAnimationFrame(draw);
        }
      }

      canvas.addEventListener('mousemove', function (e) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        hoveredAirport = null;
        for (const ap of airports.slice(1)) {
          const pos = getPos(ap);
          if (Math.hypot(mx - pos.x, my - pos.y) < 24) {
            hoveredAirport = ap;
            break;
          }
        }
      });

      canvas.addEventListener('click', function (e) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        for (const ap of airports.slice(1)) {
          const pos = getPos(ap);
          if (Math.hypot(mx - pos.x, my - pos.y) < 30) {
            spawnFlight(ap.code);
            return;
          }
        }
        spawnFlight();
      });

      const dispatchBtn = doc.querySelector('#dispatch-flight-btn');
      if (dispatchBtn) {
        dispatchBtn.addEventListener('click', function () {
          spawnFlight();
        });
      }

      window.addEventListener('resize', resize);
      resize();

      // Seed initial flights
      spawnFlight('LHR');
      spawnFlight('DXB');
      spawnFlight('JNB');
      spawnFlight('AMS');
      spawnFlight('FRA');
      spawnFlight('HKG');
      spawnFlight('BOM');
      draw();
    })();

    // Interactive Scenario Modeller
    (function () {
      const routeData = {
        LHR: { label: 'NBO → LHR', baseFuel: 48400, handling: 18900, nav: 14200, crew: 12100 },
        AMS: { label: 'NBO → AMS', baseFuel: 46800, handling: 17600, nav: 13800, crew: 11800 },
        DXB: { label: 'NBO → DXB', baseFuel: 26400, handling: 12400, nav: 8100, crew: 7900 },
        JNB: { label: 'NBO → JNB', baseFuel: 22100, handling: 10800, nav: 6900, crew: 7200 },
        HKG: { label: 'NBO → HKG', baseFuel: 62500, handling: 22400, nav: 18600, crew: 15400 }
      };

      let selectedAircraft = 'B737-800F';
      const routeSelect = doc.querySelector('#sim-route');
      const payloadInput = doc.querySelector('#sim-payload');
      const aircraftBtns = doc.querySelectorAll('.sim-aircraft-btn');

      function formatUSD(val) {
        return 'USD ' + Math.round(val).toLocaleString('en-US');
      }

      function updateSimulator() {
        const routeKey = routeSelect ? routeSelect.value : 'LHR';
        const payloadPct = payloadInput ? Number(payloadInput.value) : 85;
        const r = routeData[routeKey] || routeData.LHR;

        const maxTons = selectedAircraft === 'B787-8' ? 45.0 : 23.9;
        const tons = ((maxTons * payloadPct) / 100).toFixed(1);
        const aircraftMult = selectedAircraft === 'B787-8' ? 1.48 : 1.0;
        const payloadMult = 0.85 + (payloadPct / 100) * 0.25;

        const fuel = r.baseFuel * aircraftMult * payloadMult;
        const handling = r.handling * aircraftMult;
        const nav = r.nav * (selectedAircraft === 'B787-8' ? 1.25 : 1.0);
        const crew = r.crew * (selectedAircraft === 'B787-8' ? 1.3 : 1.0);

        const totalCost = fuel + handling + nav + crew;
        const marginPct = 0.165 + ((payloadPct - 60) / 40) * 0.055;
        const totalQuote = totalCost / (1 - marginPct);
        const profit = totalQuote - totalCost;

        const payloadLabel = doc.querySelector('#sim-payload-label');
        if (payloadLabel) payloadLabel.textContent = `${payloadPct}% (${tons} t)`;

        const titleEl = doc.querySelector('#sim-summary-title');
        if (titleEl) titleEl.textContent = `${r.label} • ${selectedAircraft}`;

        const marginBadge = doc.querySelector('#sim-margin-badge');
        if (marginBadge) marginBadge.textContent = `+${(marginPct * 100).toFixed(1)}% Net Margin`;

        doc.querySelector('#cost-fuel').textContent = formatUSD(fuel);
        doc.querySelector('#cost-handling').textContent = formatUSD(handling);
        doc.querySelector('#cost-nav').textContent = formatUSD(nav);
        doc.querySelector('#cost-crew').textContent = formatUSD(crew);
        doc.querySelector('#sim-total-quote').textContent = formatUSD(totalQuote);
        doc.querySelector('#sim-profit').textContent = formatUSD(profit);
      }

      if (routeSelect) routeSelect.addEventListener('change', updateSimulator);
      if (payloadInput) payloadInput.addEventListener('input', updateSimulator);

      aircraftBtns.forEach(btn => {
        btn.addEventListener('click', function () {
          selectedAircraft = btn.getAttribute('data-aircraft') || 'B737-800F';
          aircraftBtns.forEach(b => {
            const active = b === btn;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('border-light-primary', active);
            b.classList.toggle('bg-light-surface', !active);
            b.classList.toggle('text-light-on-surface', !active);
            b.classList.toggle('border-light-outline-variant', !active);
            const sub = b.querySelector('.font-mono');
            if (sub) {
              sub.classList.toggle('opacity-90', active);
              sub.classList.toggle('text-light-on-surface-variant', !active);
            }
          });
          updateSimulator();
        });
      });

      updateSimulator();
    })();
  }
}

import { Component, inject } from '@angular/core';
import { LoadingService } from 'src/app/core/loading.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-leads',
  imports: [FormsModule],
  templateUrl: './leads.component.html'
})
export class LeadsComponent {
  private loading = inject(LoadingService);

  constructor() { this.loading.flash(900); }
  search = '';
  status = 'all';

  statuses = ['all', 'New', 'Contacted', 'Qualified', 'Converted', 'Lost'];

  leads = [
    { name: 'Elena Marsh', company: 'Orchid Freight Ltd', email: 'e.marsh@orchidfreight.co.ke', phone: '+254 722 410 893', source: 'Website Enquiry', status: 'New', statusCls: 'bg-light-primary/10 text-light-primary', route: 'NBO → LHR', cargo: '~30 t perishables', received: '09 Dec 2026', desc: 'Regional exporter seeking weekly fresh-produce uplift to European retail chains. Asked about B787-8F availability and cool-chain handling at LHR.' },
    { name: 'David Ochieng', company: 'Savannah Pharma Distributors', email: 'd.ochieng@savannahpharma.co.ke', phone: '+254 733 882 104', source: 'Trade Show', status: 'Contacted', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container', route: 'NBO → FRA', cargo: '~12 t CEIV pharma', received: '08 Dec 2026', desc: 'Pharma distributor needs GDP-compliant airlift for temperature-sensitive oncology products. Requires SERVO/VERICARE validation before commitment.' },
    { name: 'Priya Nair', company: 'Coastline Automotive Parts', email: 'priya.n@coastlineauto.ae', phone: '+971 50 664 2210', source: 'Partner Referral', status: 'Qualified', statusCls: 'bg-warning/15 text-warning', route: 'DXB → NBO', cargo: '~18 t automotive', received: '05 Dec 2026', desc: 'UAE-based importer of German auto parts evaluating east-africa distribution. Interested in monthly B737-800F charters with return-leg positioning.' },
    { name: 'Tom Becker', company: 'Rhine Valley Wines GmbH', email: 't.becker@rhinevalley.de', phone: '+49 211 555 7842', source: 'Website Enquiry', status: 'New', statusCls: 'bg-light-primary/10 text-light-primary', route: 'FRA → NBO', cargo: '~22 t wine', received: '09 Dec 2026', desc: 'Family winery looking to ship premium wine shipments to Nairobi hospitality group. Needs proof of cool-chain integrity and insurance options.' },
    { name: 'Grace Wambui', company: 'Highland Horticulture SACCO', email: 'grace.w@highlandhort.co.ke', phone: '+254 720 195 667', source: 'Cold Call', status: 'Qualified', statusCls: 'bg-warning/15 text-warning', route: 'NBO → JNB', cargo: '~15 t flowers', received: '03 Dec 2026', desc: 'Horticulture collective exporting roses and avocados to southern African markets. Price-sensitive; evaluating against road freight for regional routes.' },
    { name: 'Ahmed Al-Rashid', company: 'Gulf Crest Trading', email: 'ahmed.gr@gulfcrest.ae', phone: '+971 4 555 9034', source: 'Website Enquiry', status: 'Converted', statusCls: 'bg-success/15 text-success', route: 'DXB → NBO', cargo: '~25 t general', received: '28 Nov 2026', desc: 'Converted — signed charter agreement for electronics uplift. Now a recurring customer; onboarded to charter portal with account code KQ-C-118.' },
    { name: 'Sofia Lindqvist', company: 'Nordwind Exports AB', email: 's.lindqvist@nordwindexport.se', phone: '+46 8 555 4412', source: 'Email Campaign', status: 'Contacted', statusCls: 'bg-light-tertiary-container text-light-on-tertiary-container', route: 'ARN → NBO', cargo: '~20 t mixed', received: '07 Dec 2026', desc: 'Swedish exporter of forest products and furniture. First-time charter customer; needs guidance on Kenyan import documentation requirements.' },
    { name: 'James Mwangi', company: 'Savanna Leather Works', email: 'j.mwangi@savannaleather.co.ke', phone: '+254 711 630 485', source: 'Website Enquiry', status: 'Lost', statusCls: 'bg-light-error-container text-light-on-error-container', route: 'NBO → DXB', cargo: '~8 t luxury goods', received: '30 Nov 2026', desc: 'Lost — customer chose sea freight on cost. Noted preference for quarterly consolidated shipments; revisit Q1 2027.' }
  ];

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.leads.filter(l =>
      (this.status === 'all' || l.status === this.status) &&
      (!q || [l.name, l.company, l.email, l.route, l.desc].join(' ').toLowerCase().includes(q))
    );
  }
}

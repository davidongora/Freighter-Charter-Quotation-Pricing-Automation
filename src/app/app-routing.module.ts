import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';

const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./kq/landing/landing.component').then((c) => c.LandingComponent)
  },
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: '/dashboard',
        pathMatch: 'full'
      },
      // Overview
      {
        path: 'dashboard',
        loadComponent: () => import('./kq/overview/overview.component').then((c) => c.OverviewComponent)
      },
      // Charter Management
      {
        path: 'charter-requests',
        loadComponent: () => import('./kq/charter-requests/charter-requests.component').then((c) => c.CharterRequestsComponent)
      },
      {
        path: 'new-request',
        loadComponent: () => import('./kq/new-request/new-request.component').then((c) => c.NewRequestComponent)
      },
      {
        path: 'requests/:id',
        loadComponent: () => import('./kq/request-details/request-details.component').then((c) => c.RequestDetailsComponent)
      },
      {
        path: 'charter-schedule',
        loadComponent: () => import('./kq/charter-schedule/charter-schedule.component').then((c) => c.CharterScheduleComponent)
      },
      // Operations & Costing
      {
        path: 'operational-assessment',
        loadComponent: () => import('./kq/operational-assessment/operational-assessment.component').then((c) => c.OperationalAssessmentComponent)
      },
      {
        path: 'cost-inputs',
        loadComponent: () => import('./kq/cost-inputs/cost-inputs.component').then((c) => c.CostInputsComponent)
      },
      {
        path: 'cost-breakdown',
        loadComponent: () => import('./kq/cost-breakdown/cost-breakdown.component').then((c) => c.CostBreakdownComponent)
      },
      // Pricing & Quotations
      {
        path: 'pricing-simulator',
        loadComponent: () => import('./kq/charter-request/charter-request.component').then((c) => c.CharterRequestComponent)
      },
      {
        path: 'charter-request',
        redirectTo: '/pricing-simulator',
        pathMatch: 'full'
      },
      {
        path: 'scenarios',
        loadComponent: () => import('./kq/scenario-comparison/scenario-comparison.component').then((c) => c.ScenarioComparisonComponent)
      },
      {
        path: 'scenario-comparison',
        redirectTo: '/scenarios',
        pathMatch: 'full'
      },
      {
        path: 'approvals',
        loadComponent: () => import('./kq/approvals/approvals.component').then((c) => c.ApprovalsComponent)
      },
      {
        path: 'approval-centre',
        redirectTo: '/approvals',
        pathMatch: 'full'
      },
      {
        path: 'quotation-builder',
        loadComponent: () => import('./kq/quotation/quotation.component').then((c) => c.QuotationComponent)
      },
      {
        path: 'quotations',
        redirectTo: '/quotation-builder',
        pathMatch: 'full'
      },
      {
        path: 'quotation-history',
        loadComponent: () => import('./kq/quotation-history/quotation-history.component').then((c) => c.QuotationHistoryComponent)
      },
      // Commercial
      {
        path: 'leads',
        loadComponent: () => import('./kq/leads/leads.component').then((c) => c.LeadsComponent)
      },
      {
        path: 'customers',
        loadComponent: () => import('./kq/customers/customers.component').then((c) => c.CustomersComponent)
      },
      {
        path: 'invoices',
        loadComponent: () => import('./kq/invoices/invoices.component').then((c) => c.InvoicesComponent)
      },
      {
        path: 'analytics',
        loadComponent: () => import('./kq/dashboard/dashboard.component').then((c) => c.DashboardComponent)
      },
      {
        path: 'commercial-analytics',
        redirectTo: '/analytics',
        pathMatch: 'full'
      },
      // Operations view (shipment tracker)
      {
        path: 'shipments',
        loadComponent: () => import('./kq/shipments/shipments.component').then((c) => c.ShipmentsComponent)
      },
      // Workspace
      {
        path: 'notifications',
        loadComponent: () => import('./kq/notifications/notifications.component').then((c) => c.NotificationsComponent)
      },
      {
        path: 'activity',
        loadComponent: () => import('./kq/activity-trail/activity-trail.component').then((c) => c.ActivityTrailComponent)
      },
      {
        path: 'audit-trail',
        redirectTo: '/activity',
        pathMatch: 'full'
      },
      {
        path: 'settings',
        loadComponent: () => import('./kq/settings/settings.component').then((c) => c.SettingsComponent)
      }
    ]
  },
  {
    path: '',
    component: GuestComponent,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./demo/pages/authentication/login/login.component').then((c) => c.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./demo/pages/authentication/register/register.component').then((c) => c.RegisterComponent)
      },
      {
        path: 'signup',
        redirectTo: '/register',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

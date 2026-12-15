export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
  role?: string[];
  isMainParent?: boolean;
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'overview',
    title: 'Overview',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'dashboard',
        title: 'Dashboard',
        type: 'item',
        classes: 'nav-item',
        url: '/dashboard',
        icon: 'ti ti-dashboard',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'charter-workspace',
    title: 'Charter Workspace',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'charter-requests',
        title: 'Charter Requests',
        type: 'item',
        classes: 'nav-item',
        url: '/charter-requests',
        icon: 'ti ti-inbox',
        breadcrumbs: false
      },
      {
        id: 'new-request',
        title: 'New Request',
        type: 'item',
        classes: 'nav-item',
        url: '/new-request',
        icon: 'ti ti-file-plus',
        breadcrumbs: false
      },
      {
        id: 'charter-schedule',
        title: 'Charter Schedule',
        type: 'item',
        classes: 'nav-item',
        url: '/charter-schedule',
        icon: 'ti ti-calendar-event',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'operations-costing',
    title: 'Operations & Costing',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'operational-assessment',
        title: 'Operational Assessment',
        type: 'item',
        classes: 'nav-item',
        url: '/operational-assessment',
        icon: 'ti ti-plane',
        breadcrumbs: false
      },
      {
        id: 'cost-inputs',
        title: 'Cost Inputs',
        type: 'item',
        classes: 'nav-item',
        url: '/cost-inputs',
        icon: 'ti ti-database',
        breadcrumbs: false
      },
      {
        id: 'cost-breakdown',
        title: 'Cost Breakdown',
        type: 'item',
        classes: 'nav-item',
        url: '/cost-breakdown',
        icon: 'ti ti-calculator',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'pricing-quotations',
    title: 'Pricing & Quotations',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'pricing-simulator',
        title: 'Pricing Simulator',
        type: 'item',
        classes: 'nav-item',
        url: '/pricing-simulator',
        icon: 'ti ti-adjustments',
        breadcrumbs: false
      },
      {
        id: 'scenarios',
        title: 'Scenario Comparison',
        type: 'item',
        classes: 'nav-item',
        url: '/scenarios',
        icon: 'ti ti-git-compare',
        breadcrumbs: false
      },
      {
        id: 'approvals',
        title: 'Approval Centre',
        type: 'item',
        classes: 'nav-item',
        url: '/approvals',
        icon: 'ti ti-shield-check',
        breadcrumbs: false
      },
      {
        id: 'quotation-builder',
        title: 'Quotation Builder',
        type: 'item',
        classes: 'nav-item',
        url: '/quotation-builder',
        icon: 'ti ti-file-description',
        breadcrumbs: false
      },
      {
        id: 'quotation-history',
        title: 'Quotation History',
        type: 'item',
        classes: 'nav-item',
        url: '/quotation-history',
        icon: 'ti ti-history',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'leads',
        title: 'Leads',
        type: 'item',
        classes: 'nav-item',
        url: '/leads',
        icon: 'ti ti-user-search',
        breadcrumbs: false
      },
      {
        id: 'customers',
        title: 'Customers',
        type: 'item',
        classes: 'nav-item',
        url: '/customers',
        icon: 'ti ti-users',
        breadcrumbs: false
      },
      {
        id: 'invoices',
        title: 'Invoices',
        type: 'item',
        classes: 'nav-item',
        url: '/invoices',
        icon: 'ti ti-file-invoice',
        breadcrumbs: false
      },
      {
        id: 'analytics',
        title: 'Commercial Analytics',
        type: 'item',
        classes: 'nav-item',
        url: '/analytics',
        icon: 'ti ti-chart-line',
        breadcrumbs: false
      },
      {
        id: 'shipments',
        title: 'Shipment Tracker',
        type: 'item',
        classes: 'nav-item',
        url: '/shipments',
        icon: 'ti ti-package',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'system',
    title: 'System',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'notifications',
        title: 'Notifications',
        type: 'item',
        classes: 'nav-item',
        url: '/notifications',
        icon: 'ti ti-bell',
        breadcrumbs: false
      },
      {
        id: 'activity',
        title: 'Activity & Audit Trail',
        type: 'item',
        classes: 'nav-item',
        url: '/activity',
        icon: 'ti ti-list-check',
        breadcrumbs: false
      },
      {
        id: 'settings',
        title: 'My Settings',
        type: 'item',
        classes: 'nav-item',
        url: '/settings',
        icon: 'ti ti-settings',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'pages',
    title: 'Pages',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'landing',
        title: 'Landing Page',
        type: 'item',
        classes: 'nav-item',
        url: '/',
        icon: 'ti ti-world',
        target: true,
        breadcrumbs: false
      },
      {
        id: 'Authentication',
        title: 'Authentication',
        type: 'collapse',
        icon: 'ti ti-key',
        children: [
          {
            id: 'login',
            title: 'Login',
            type: 'item',
            url: '/login',
            target: true,
            breadcrumbs: false
          },
          {
            id: 'register',
            title: 'Register',
            type: 'item',
            url: '/register',
            target: true,
            breadcrumbs: false
          }
        ]
      }
    ]
  }
];

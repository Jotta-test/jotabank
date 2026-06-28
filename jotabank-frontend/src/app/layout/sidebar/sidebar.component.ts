import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly navItems: NavItem[] = [
    { label: 'Início',        icon: '⊞', route: '/dashboard'  },
    { label: 'Extrato',       icon: '≡', route: '/account'    },
    { label: 'Pix',           icon: '◈', route: '/pix'        },
    { label: 'Cartão',        icon: '▭', route: '/card'       },
    { label: 'Pagamentos',    icon: '◎', route: '/payment'    },
    { label: 'Investimentos', icon: '◬', route: '/investment' },
  ];

  constructor(readonly auth: AuthService) {}
}

import { Component, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  balanceVisible = signal(true);

  constructor(readonly auth: AuthService) {}

  toggleBalance() {
    this.balanceVisible.update(v => !v);
  }
}

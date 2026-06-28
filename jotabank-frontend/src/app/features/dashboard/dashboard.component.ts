import { Component, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  description: string;
  amount: number;
  date: Date;
  category: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  balanceVisible = signal(true);

  balance = signal(4250.75);
  creditLimit = signal(2000);
  creditUsed = signal(340.5);

  transactions = signal<Transaction[]>([
    { id: '1', type: 'credit',  description: 'Pix recebido — Maria',  amount: 500,    date: new Date(), category: 'Transferência' },
    { id: '2', type: 'debit',   description: 'Supermercado Extra',    amount: 189.90, date: new Date(), category: 'Alimentação'  },
    { id: '3', type: 'debit',   description: 'Netflix',               amount: 55.90,  date: new Date(), category: 'Streaming'    },
    { id: '4', type: 'credit',  description: 'Salário',               amount: 3200,   date: new Date(), category: 'Renda'        },
    { id: '5', type: 'debit',   description: 'Uber',                  amount: 22.50,  date: new Date(), category: 'Transporte'   },
  ]);

  constructor(readonly auth: AuthService) {}

  toggleBalance() { this.balanceVisible.update(v => !v); }

  get creditAvailable() { return this.creditLimit() - this.creditUsed(); }
}

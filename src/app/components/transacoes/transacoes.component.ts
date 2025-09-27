import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';

interface Transaction {
  date: string;
  type: 'Crédito' | 'Débito';
  amount: number;
}

@Component({
  selector: 'app-transacoes',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule],
  templateUrl: './transacoes.component.html',
  styleUrls: ['./transacoes.component.scss'],
})
export class TransacoesComponent implements OnInit {
  transactions: Transaction[] = [];
  displayedColumns: string[] = ['date', 'type', 'amount'];

  ngOnInit(): void {
    //mock para listar transações em tela

    this.transactions = [
      { date: '2025-09-01', type: 'Crédito', amount: 500 },
      { date: '2025-09-03', type: 'Débito', amount: 200 },
      { date: '2025-09-05', type: 'Crédito', amount: 1200 },
      { date: '2025-09-07', type: 'Débito', amount: 450 },
    ];
  }
}

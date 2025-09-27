import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './relatorios.component.html',
  styleUrls: ['./relatorios.component.scss'],
})
export class RelatoriosComponent implements OnInit {
  //mock para mostrar relatorio em tela

  totalTransactions = 120;
  totalCredits = 85000;
  totalDebits = 43000;

  ngOnInit(): void {}
}

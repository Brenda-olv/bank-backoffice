import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-bank-office',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, RouterModule],
  templateUrl: './bank-office.component.html',
  styleUrls: ['./bank-office.component.scss'],
})
export class BankOfficeComponent {
  constructor(private router: Router) {}
  menuOptions = [
    { label: 'Dashboard', selected: true, route: '/dashboard' },
    { label: 'Transações', selected: false, route: '/transacoes' },
    { label: 'Relatórios', selected: false, route: '/relatorios' },
  ];

  selectMenu(option: any) {
    this.menuOptions.forEach((opt) => (opt.selected = false));
    option.selected = true;
    this.router.navigate([option.route]);
  }
}

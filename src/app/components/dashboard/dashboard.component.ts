import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatListModule } from '@angular/material/list';
import { Router } from '@angular/router';
import { ClientFormComponent } from '../../shared/client-form/client-form.component';
import { ClientService } from '../../core/services/client.service';
import { Client } from '../../core/models/client-model';
import { AccountMaskPipe } from '../../shared/pipes/account-mask.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatToolbarModule,
    MatDialogModule,
    MatPaginatorModule,
    MatSortModule,
    MatListModule,
    ClientFormComponent,
    AccountMaskPipe,
  ],
  providers: [CurrencyPipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  displayedColumns: string[] = ['name', 'accountNumber', 'balance', 'actions'];
  dataSource!: MatTableDataSource<Client>;

  menuOptions = [
    { label: 'Dashboard', selected: true, route: '/dashboard' },
    { label: 'Dados do cliente', selected: false, route: '/dashboard' },
    { label: 'Investimentos', selected: false, route: '/dashboard' },
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  accounts: Client[] = [];

  constructor(
    private clientService: ClientService,
    private dialog: MatDialog,
    private router: Router,
    private currencyPipe: CurrencyPipe
  ) {}

  ngOnInit(): void {
    this.clientService.accounts$.subscribe((accounts) => {
      this.accounts = accounts;
      this.dataSource = new MatTableDataSource(this.accounts);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  selectMenu(option: any) {
    this.menuOptions.forEach((opt) => (opt.selected = false));
    option.selected = true;
    this.router.navigate([option.route]);
  }

  createAccount(): void {
    const dialogRef = this.dialog.open(ClientFormComponent, { width: '500px' });
    dialogRef.componentInstance.client = null;

    dialogRef.afterClosed().subscribe((result: Client | undefined) => {
      if (result) this.clientService.addAccount(result);
    });
  }

  editAccount(account: Client): void {
    const dialogRef = this.dialog.open(ClientFormComponent, { width: '500px' });
    dialogRef.componentInstance.client = account;

    dialogRef.afterClosed().subscribe((result: Client | undefined) => {
      if (result) this.clientService.updateAccount(result);
    });
  }

  deleteAccount(id: number): void {
    this.clientService.deleteAccount(id);
  }

  get totalBalance(): string {
    const total = this.accounts.reduce((sum, acc) => sum + acc.balance, 0);
    return (
      this.currencyPipe.transform(total, 'BRL', 'symbol', '1.2-2') || 'R$ 0,00'
    );
  }

  get totalAccounts(): number {
    return this.accounts.length;
  }

  formatBalance(value: number): string {
    return (
      this.currencyPipe.transform(value, 'BRL', 'symbol', '1.2-2') || 'R$ 0,00'
    );
  }
}

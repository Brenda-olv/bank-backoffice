import { DashboardComponent } from './dashboard.component';
import { CurrencyPipe, registerLocaleData } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ClientService } from '../../core/services/client.service';
import { Client } from '../../core/models/client-model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let clientService: jest.Mocked<ClientService>;
  let dialog: jest.Mocked<MatDialog>;
  let router: jest.Mocked<Router>;
  let currencyPipe: CurrencyPipe;
  beforeEach(() => {
    clientService = {
      accounts$: { subscribe: jest.fn() } as any,
      addAccount: jest.fn(),
      updateAccount: jest.fn(),
      deleteAccount: jest.fn(),
    } as any;
    dialog = {
      open: jest.fn(),
    } as any;
    router = {
      navigate: jest.fn(),
    } as any;
    currencyPipe = new CurrencyPipe('pt-BR');

    component = new DashboardComponent(
      clientService,
      dialog,
      router,
      currencyPipe
    );
    component.accounts = [
      { id: 1, name: 'Alice', accountNumber: '123', balance: 1000 },
      { id: 2, name: 'Bob', accountNumber: '456', balance: 2000 },
    ] as Client[];
    component.dataSource = { paginator: null, sort: null } as any;
  });

  it('should calculate totalAccounts', () => {
    expect(component.totalAccounts).toBe(2);
  });

  it('should select menu and navigate', () => {
    const option = { label: 'Dashboard', selected: false, route: '/dashboard' };
    component.menuOptions = [
      { label: 'Dashboard', selected: false, route: '/dashboard' },
      { label: 'Other', selected: true, route: '/other' },
    ];
    component.selectMenu(option);
    expect(option.selected).toBe(true);
    expect(component.menuOptions[1].selected).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith([option.route]);
  });

  it('should call clientService.deleteAccount', () => {
    component.deleteAccount(1);
    expect(clientService.deleteAccount).toHaveBeenCalledWith(1);
  });

  it('should call clientService.addAccount on createAccount dialog close', () => {
    const afterClosed = {
      subscribe: (fn: any) =>
        fn({ id: 3, name: 'Carol', accountNumber: '789', balance: 3000 }),
    };
    dialog.open.mockReturnValue({
      componentInstance: {},
      afterClosed: () => afterClosed,
    } as any);
    component.createAccount();
    expect(clientService.addAccount).toHaveBeenCalledWith({
      id: 3,
      name: 'Carol',
      accountNumber: '789',
      balance: 3000,
    });
  });
});

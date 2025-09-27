import { TestBed } from '@angular/core/testing';
import { ClientService } from './client.service';
import { Client } from '../models/client-model';

describe('ClientService', () => {
  let service: ClientService;

  beforeEach(() => {
    service = new ClientService();
  });

  it('should return initial accounts', () => {
    const accounts = service.getAccounts();
    expect(accounts.length).toBe(3);
    expect(accounts[0].name).toBe('Brenda Oliveira');
  });

  it('should add a new account', () => {
    const newClient: Client = {
      id: 0,
      name: 'Carlos Silva',
      accountNumber: '11111-1',
      balance: 2000,
    };
    service.addAccount(newClient);
    const accounts = service.getAccounts();
    expect(accounts.length).toBe(4);
    expect(accounts[3].name).toBe('Carlos Silva');
    expect(accounts[3].id).toBeGreaterThan(0);
  });

  it('should update an account', () => {
    const updatedClient: Client = {
      id: 2,
      name: 'Bruna Barbosa',
      accountNumber: '65432-1',
      balance: 4000,
    };
    service.updateAccount(updatedClient);
    const accounts = service.getAccounts();
    const account = accounts.find((a) => a.id === 2);
    expect(account?.balance).toBe(4000);
  });

  it('should delete an account', () => {
    service.deleteAccount(1);
    const accounts = service.getAccounts();
    expect(accounts.length).toBe(2);
    expect(accounts.find((a) => a.id === 1)).toBeUndefined();
  });

  it('accounts$ should emit updated accounts', (done) => {
    service.accounts$.subscribe((accounts) => {
      if (accounts.length === 4) {
        expect(accounts[3].name).toBe('Carlos Silva');
        done();
      }
    });
    service.addAccount({
      id: 0,
      name: 'Carlos Silva',
      accountNumber: '11111-1',
      balance: 2000,
    });
  });

  it('should generate correct id for new account', () => {
    const newClient: Client = {
      id: 0,
      name: 'Ana Souza',
      accountNumber: '22222-2',
      balance: 3000,
    };
    service.addAccount(newClient);
    const accounts = service.getAccounts();
    expect(accounts[accounts.length - 1].id).toBe(4);
  });
});

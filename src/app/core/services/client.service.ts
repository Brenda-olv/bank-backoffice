import { Injectable } from '@angular/core';
import { Client } from '../models/client-model';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private accounts: Client[] = [
    {
      id: 1,
      name: 'Brenda Oliveira',
      accountNumber: '12345-6',
      balance: 1500.75,
    },
    {
      id: 2,
      name: 'Bruna Barbosa',
      accountNumber: '65432-1',
      balance: 3250.0,
    },
    {
      id: 3,
      name: 'Beatriz Alves',
      accountNumber: '98765-4',
      balance: 890.5,
    },
  ];

  private accountsSubject = new BehaviorSubject<Client[]>([...this.accounts]);
  accounts$ = this.accountsSubject.asObservable();

  getAccounts(): Client[] {
    return [...this.accounts];
  }

  addAccount(client: Client) {
    client.id = this.generateId();
    this.accounts.push(client);
    this.accountsSubject.next([...this.accounts]);
  }

  updateAccount(updatedClient: Client) {
    const index = this.accounts.findIndex((c) => c.id === updatedClient.id);
    if (index > -1) this.accounts[index] = { ...updatedClient };
    this.accountsSubject.next([...this.accounts]);
  }

  deleteAccount(id: number) {
    this.accounts = this.accounts.filter((c) => c.id !== id);
    this.accountsSubject.next([...this.accounts]);
  }

  private generateId(): number {
    return this.accounts.length
      ? Math.max(...this.accounts.map((c) => c.id)) + 1
      : 1;
  }
}

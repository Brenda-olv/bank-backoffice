import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { BankOfficeComponent } from './bank-office/bank-office.component';

@Component({
  imports: [NxWelcome, RouterModule, BankOfficeComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'bank-backoffice';
}

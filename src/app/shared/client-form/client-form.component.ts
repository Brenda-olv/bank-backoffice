import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { Client } from '../../core/models/client-model';
import { CurrencyBrlPipe } from '../pipes/currency.pipe';
import { AccountMaskPipe } from '../pipes/account-mask.pipe';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    CurrencyBrlPipe,
    AccountMaskPipe,
  ],
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.scss'],
})
export class ClientFormComponent implements OnInit {
  form!: FormGroup;
  client: Client | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ClientFormComponent>
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [this.client?.id ?? 0],
      name: [
        this.client?.name ?? '',
        [Validators.required, Validators.minLength(2)],
      ],
      accountNumber: [
        this.client?.accountNumber ?? '',
        [Validators.required, Validators.pattern(/^\d{5}-\d$/)],
      ],
      balance: [this.client?.balance ?? '', [Validators.required]],
    });
  }

  formatAccount(event: any) {
    const value = event.target.value;
    const cleaned = value.replace(/\D/g, '').slice(0, 6);
    event.target.value = cleaned.replace(/(\d{5})(\d)/, '$1-$2');
    this.form.controls['accountNumber'].setValue(event.target.value, {
      emitEvent: false,
    });
  }

  formatBalance(event: any) {
    const value =
      parseFloat(event.target.value.replace(/\./g, '').replace(',', '.')) || 0;
    event.target.value = value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
    this.form.controls['balance'].setValue(value, { emitEvent: false });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.form.value);
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  get name() {
    return this.form.get('name');
  }
  get accountNumber() {
    return this.form.get('accountNumber');
  }
  get balance() {
    return this.form.get('balance');
  }
}

import { TestBed } from '@angular/core/testing';
import { ClientFormComponent } from './client-form.component';
import { MatDialogRef } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { FormBuilder } from '@angular/forms';

describe('ClientFormComponent', () => {
  let component: ClientFormComponent;
  let dialogRefMock: { close: jest.Mock };
  let fb: FormBuilder;

  beforeEach(() => {
    dialogRefMock = { close: jest.fn() };
    fb = new FormBuilder();

    TestBed.configureTestingModule({
      imports: [ClientFormComponent, NoopAnimationsModule],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefMock },
        { provide: FormBuilder, useValue: fb },
      ],
    });

    const fixture = TestBed.createComponent(ClientFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    expect(component.form).toBeDefined();
    expect(component.name?.value).toBe('');
    expect(component.accountNumber?.value).toBe('');
    expect(component.balance?.value).toBe('');
  });

  it('should validate required name field', () => {
    component.form.controls['name'].setValue('');
    expect(component.form.valid).toBeFalsy();
    expect(component.name?.hasError('required')).toBe(true);
  });

  it('should validate minLength for name', () => {
    component.form.controls['name'].setValue('A');
    expect(component.name?.hasError('minlength')).toBe(true);
  });

  it('should validate accountNumber pattern', () => {
    component.form.controls['accountNumber'].setValue('1234567');
    expect(component.accountNumber?.hasError('pattern')).toBe(true);
    component.form.controls['accountNumber'].setValue('12345-6');
    expect(component.accountNumber?.valid).toBe(true);
  });

  it('should format account number', () => {
    const event = { target: { value: '123456' } };
    component.formatAccount(event);
    expect(event.target.value).toBe('12345-6');
    expect(component.accountNumber?.value).toBe('12345-6');
  });

  it('should format balance', () => {
    const event = { target: { value: '1234,56' } };
    component.formatBalance(event);
    expect(event.target.value).toContain('R$');
    expect(component.balance?.value).toBe(1234.56);
  });

  it('should not submit invalid form', () => {
    component.form.controls['name'].setValue('');
    component.onSubmit();
    expect(dialogRefMock.close).not.toHaveBeenCalled();
  });

  it('should submit valid form', () => {
    component.form.controls['name'].setValue('Teste');
    component.form.controls['accountNumber'].setValue('12345-6');
    component.form.controls['balance'].setValue(100);
    component.onSubmit();
    expect(dialogRefMock.close).toHaveBeenCalledWith(component.form.value);
  });

  it('should cancel and close dialog', () => {
    component.onCancel();
    expect(dialogRefMock.close).toHaveBeenCalled();
  });

  it('should get name, accountNumber, and balance getters', () => {
    expect(component.name).toBe(component.form.get('name'));
    expect(component.accountNumber).toBe(component.form.get('accountNumber'));
    expect(component.balance).toBe(component.form.get('balance'));
  });

  it('should handle empty account number formatting', () => {
    const event = { target: { value: '' } };
    component.formatAccount(event);
    expect(event.target.value).toBe('');
    expect(component.accountNumber?.value).toBe('');
  });

  it('should handle invalid balance input', () => {
    const event = { target: { value: 'abc' } };
    component.formatBalance(event);
    expect(component.balance?.value).toBe(0);
  });
});

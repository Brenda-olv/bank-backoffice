import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BankOfficeComponent } from './bank-office.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('BankOfficeComponent', () => {
  let component: BankOfficeComponent;
  let fixture: ComponentFixture<BankOfficeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankOfficeComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(BankOfficeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have menu options', () => {
    expect(component.menuOptions.length).toBeGreaterThan(0);
  });

  it('should select menu option', () => {
    const option = component.menuOptions[1];
    component.selectMenu(option);
    expect(option.selected).toBeTruthy();
  });
});

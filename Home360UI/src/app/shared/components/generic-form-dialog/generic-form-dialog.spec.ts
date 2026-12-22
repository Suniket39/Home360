import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericFormDialog } from './generic-form-dialog';

describe('GenericFormDialog', () => {
  let component: GenericFormDialog;
  let fixture: ComponentFixture<GenericFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenericFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(GenericFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

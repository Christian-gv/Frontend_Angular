import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuristaForm } from './turista-form';

describe('TuristaForm', () => {
  let component: TuristaForm;
  let fixture: ComponentFixture<TuristaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TuristaForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TuristaForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

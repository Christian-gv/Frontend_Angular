import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuristaList } from './turista-list';

describe('TuristaList', () => {
  let component: TuristaList;
  let fixture: ComponentFixture<TuristaList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TuristaList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TuristaList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

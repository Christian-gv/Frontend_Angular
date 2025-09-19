import { TestBed } from '@angular/core/testing';

import { Turista } from './turista';

describe('Turista', () => {
  let service: Turista;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Turista);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

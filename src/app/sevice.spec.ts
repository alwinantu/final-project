import { TestBed } from '@angular/core/testing';

import { Sevice } from './sevice';

describe('Sevice', () => {
  let service: Sevice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Sevice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { WorldcupService } from './worldcup';

describe('Worldcup', () => {
  let service: WorldcupService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorldcupService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

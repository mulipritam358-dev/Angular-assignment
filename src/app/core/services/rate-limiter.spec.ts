import { TestBed } from '@angular/core/testing';
import { RateLimiter } from './rate-limiter';

describe('RateLimiter', () => {
  let service: RateLimiter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RateLimiter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

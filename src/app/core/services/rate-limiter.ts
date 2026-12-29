import { Injectable } from '@angular/core';

import { Observable, defer, of, timer, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RateLimiterService {
  private readonly maxRequests = 5;

  private readonly windowMs = 60_000;

  private requestTimestamps: number[] = [];

  acquire(): Observable<void> {
    return defer(() => {
      const now = Date.now();

      // Remove expired request timestamps

      this.requestTimestamps = this.requestTimestamps.filter(
        (timestamp) => now - timestamp < this.windowMs,
      );

      // Request allowance is available

      if (this.requestTimestamps.length < this.maxRequests) {
        this.requestTimestamps.push(now);

        return of(void 0);
      }

      // Calculate remaining waiting time

      const oldestRequest = this.requestTimestamps[0];

      const waitTime = Math.max(0, oldestRequest + this.windowMs - now);

      // Wait and check the allowance again

      return timer(waitTime).pipe(switchMap(() => this.acquire()));
    });
  }
}

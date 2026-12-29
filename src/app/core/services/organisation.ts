import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, defer, of, map, switchMap, timer, throwError, tap } from 'rxjs';

import { RawOrganisation, OrganisationListResponse } from '../models/organisation.model';

import { normalizeOrganisations } from '../utils/organisation.mapper';

import { RateLimiterService } from './rate-limiter';

@Injectable({
  providedIn: 'root',
})
export class OrganisationService {
  private readonly http = inject(HttpClient);

  private readonly rateLimiter = inject(RateLimiterService);

  private readonly apiUrl = 'data/organisations.json';

  private readonly maxLimit = 25;

  private readonly failureRate = 0.15;

  private readonly cache = new Map<string, OrganisationListResponse>();

  getOrganisations(offset: number = 0, limit: number = 25): Observable<OrganisationListResponse> {
    if (
      !Number.isSafeInteger(offset) ||
      offset < 0 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > this.maxLimit
    ) {
      return throwError(() => new Error('Invalid request parameters'));
    }

    return defer(() => {
      const cacheKey = `${offset}:${limit}`;

      const cachedResponse = this.cache.get(cacheKey);

      // Cache hit

      if (cachedResponse) {
        return of(cachedResponse);
      }

      // Cache miss

      return this.rateLimiter.acquire().pipe(
        switchMap(() => this.fetchBatch(offset, limit)),

        tap((response) => {
          this.cache.set(cacheKey, response);
        }),
      );
    });
  }

  private fetchBatch(offset: number, limit: number): Observable<OrganisationListResponse> {
    const latency = Math.floor(Math.random() * 501) + 400;

    return timer(latency).pipe(
      switchMap(() => {
        if (Math.random() < this.failureRate) {
          return throwError(() => new Error('Unable to load organisations'));
        }

        return this.http.get<RawOrganisation[]>(this.apiUrl);
      }),

      map((records) => {
        const batch = records.slice(offset, offset + limit);

        return {
          data: normalizeOrganisations(batch, offset),

          total: records.length,

          offset,

          limit,
        };
      }),
    );
  }

  clearCache(): void {
    this.cache.clear();
  }
}

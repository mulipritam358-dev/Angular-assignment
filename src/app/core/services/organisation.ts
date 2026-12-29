import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, defer, of, map, switchMap, timer, throwError, tap } from 'rxjs';

import {
  RawOrganisation,
  Organisation,
  CreateOrganisationInput,
  OrganisationListResponse,
} from '../models/organisation.model';

import { normalizeOrganisation, normalizeOrganisations } from '../utils/organisation.mapper';

import { RateLimiterService } from './rate-limiter';

@Injectable({
  providedIn: 'root',
})
export class OrganisationService {
  private readonly http = inject(HttpClient);

  private readonly createdOrganisations: RawOrganisation[] = [];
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
        const allRecords = [...records, ...this.createdOrganisations];

        const batch = allRecords.slice(offset, offset + limit);

        return {
          data: normalizeOrganisations(batch, offset),

          total: allRecords.length,

          offset,

          limit,
        };
      }),
    );
  }

  clearCache(): void {
    this.cache.clear();
  }

  createOrganisation(
    input: CreateOrganisationInput,
    existingOrganisations: readonly Organisation[],
  ): Organisation {
    const duplicate = existingOrganisations.some(
      (organisation) => organisation.name?.trim().toLowerCase() === input.name.trim().toLowerCase(),
    );

    if (duplicate) {
      throw new Error('DUPLICATE_NAME');
    }

    const nextId = Math.max(0, ...existingOrganisations.map((org) => org.id)) + 1;

    const rawOrganisation: RawOrganisation = {
      id: nextId,

      name: input.name.trim(),

      status: input.status,

      memberCount: input.memberCount,

      owner: {
        email: input.ownerEmail.trim(),
      },

      createdAt: new Date().toISOString(),
    };

    const organisation = normalizeOrganisation(rawOrganisation, existingOrganisations.length);

    this.createdOrganisations.push(rawOrganisation);

    this.clearCache();

    return organisation;
  }
}

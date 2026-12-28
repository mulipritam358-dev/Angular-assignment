
import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import {
  Observable,
  map,
  switchMap,
  timer,
  throwError
} from 'rxjs';

import {
  RawOrganisation,
  OrganisationListResponse
} from '../models/organisation.model';

import {
  normalizeOrganisations
} from '../utils/organisation.mapper';


@Injectable({
  providedIn: 'root'
})
export class OrganisationService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'data/organisations.json';

  private readonly maxLimit = 25;

  private readonly failureRate = 0.15;


  getOrganisations(
    offset: number = 0,
    limit: number = 25
  ): Observable<OrganisationListResponse> {

    // 1. Validate request parameters
    if (
      !Number.isSafeInteger(offset) ||
      offset < 0 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > this.maxLimit
    ) {
      return throwError(() =>
        new Error('Invalid request parameters')
      );
    }


    // 2. Simulate API response time
    const latency =
      Math.floor(Math.random() * 501) + 400;


    return timer(latency).pipe(

      // 3. Simulate API failure
      switchMap(() => {

        if (Math.random() < this.failureRate) {

          return throwError(() =>
            new Error('Unable to load organisations')
          );

        }


        // 4. Fetch raw JSON data
        return this.http.get<RawOrganisation[]>(
          this.apiUrl
        );

      }),


      // 5. Prepare and normalize the response
      map((records) => {

        const batch = records.slice(
          offset,
          offset + limit
        );

        return {

          data: normalizeOrganisations(
            batch,
            offset
          ),

          total: records.length,

          offset,

          limit

        };

      })

    );

  }

}

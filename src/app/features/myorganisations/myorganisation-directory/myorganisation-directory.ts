import { Component, OnInit, DestroyRef, inject, signal, computed } from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { finalize } from 'rxjs';

import { OrganisationService } from '../../../core/services/organisation';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

import { debounceTime, distinctUntilChanged, map } from 'rxjs';

import {
  OrganisationStatusFilter,
  OrganisationSort,
  OrganisationSortField,
} from '../../../core/models/organisation.model';

import { filterOrganisations, sortOrganisations } from '../../../core/utils/organisation-query';

import { OrganisationFiltersComponent } from '../../../features/organisations/organisation-filters/organisation-filters';
import { Organisation } from '../../../core/models/organisation.model';
import { OrganisationTableComponent } from '../../organisations/organisation-table/organisation-table';

@Component({
  selector: 'app-organisation-directory',

  standalone: true,

  imports: [OrganisationTableComponent, OrganisationFiltersComponent],

  templateUrl: './myorganisation-directory.html',

  styleUrl: './myorganisation-directory.css',
})
export class OrganisationDirectoryComponent implements OnInit {
  // Dependency injection

  private readonly organisationService = inject(OrganisationService);

  private readonly destroyRef = inject(DestroyRef);

  readonly organisations = signal<Organisation[]>([]);

  readonly loading = signal(false);

  readonly error = signal<string | null>(null);

  readonly total = signal(0);

  readonly loadedCount = computed(() => this.organisations().length);

  ngOnInit(): void {
    this.loadOrganisations();
  }

  loadOrganisations(): void {
    if (this.loading()) {
      return;
    }

    this.loading.set(true);

    this.error.set(null);

    this.organisationService
      .getOrganisations(0, 25)
      .pipe(
        takeUntilDestroyed(this.destroyRef),

        finalize(() => {
          this.loading.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          this.organisations.set(response.data);

          this.total.set(response.total);
        },

        error: () => {
          this.error.set('LOAD_FAILED');
        },
      });
  }

  readonly search = signal('');

  readonly statusFilter = signal<OrganisationStatusFilter>('all');

  readonly sort = signal<OrganisationSort | null>(null);

  readonly debouncedSearch = toSignal(
    toObservable(this.search).pipe(
      map((value) => value.trim().toLowerCase()),

      debounceTime(300),

      distinctUntilChanged(),
    ),

    { initialValue: '' },
  );

  readonly filteredOrganisations = computed(() =>
    filterOrganisations(this.organisations(), this.debouncedSearch(), this.statusFilter()),
  );

  readonly visibleOrganisations = computed(() =>
    sortOrganisations(this.filteredOrganisations(), this.sort()),
  );

  readonly visibleCount = computed(() => this.visibleOrganisations().length);

  handleSearchChange(value: string): void {
    this.search.set(value);
  }

  handleStatusChange(value: OrganisationStatusFilter): void {
    this.statusFilter.set(value);
  }

  handleClearFilters(): void {
    this.search.set('');

    this.statusFilter.set('all');
  }

  handleSortChange(field: OrganisationSortField): void {
    this.sort.update((current) => {
      if (current?.field === field) {
        return {
          field,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        };
      }

      return {
        field,
        direction: 'asc',
      };
    });
  }
}

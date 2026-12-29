import { Component, OnInit, DestroyRef, inject, signal, computed } from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { finalize, EMPTY, expand, skip } from 'rxjs';

import { OrganisationService } from '../../../core/services/organisation';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import {
  OrganisationStatusFilter,
  OrganisationSort,
  OrganisationSortField,
} from '../../../core/models/organisation.model';

import text from "../../../core/i18n/en.json"
import { filterOrganisations, sortOrganisations } from '../../../core/utils/organisation-query';

import { OrganisationFiltersComponent } from '../../../features/organisations/organisation-filters/organisation-filters';
import { Organisation } from '../../../core/models/organisation.model';
import { OrganisationTableComponent } from '../../organisations/organisation-table/organisation-table';
// import { OrganisationForm } from '../../organisations/organisation-form/organisation-form';
import { OrganisationFormComponent } from '../../organisations/organisation-form/organisation-form';
import { CreateOrganisationInput } from '../../../core/models/organisation.model';
@Component({
  selector: 'app-organisation-directory',

  standalone: true,

  imports: [OrganisationTableComponent, OrganisationFiltersComponent, OrganisationFormComponent],

  templateUrl: './myorganisation-directory.html',

  styleUrl: './myorganisation-directory.css',
})
export class OrganisationDirectoryComponent implements OnInit {
  // Dependency injection

  private readonly organisationService = inject(OrganisationService);

  readonly text = text
  private readonly destroyRef = inject(DestroyRef);

  private readonly route = inject(ActivatedRoute);

  private readonly router = inject(Router);

  readonly organisations = signal<Organisation[]>([]);

  readonly loading = signal(false);

  readonly showForm = signal(false);

  readonly error = signal<string | null>(null);

  readonly total = signal(0);

  private readonly batchSize = 25;

  readonly nextOffset = signal(0);

  readonly loadingMore = signal(false);

  readonly createSuccess = signal(false);

  readonly createError = signal(false);

  readonly hasLoaded = signal(false);

  readonly isEmpty = computed(() =>

  this.allLoaded() &&
  this.loadedCount() === 0

);


readonly noSearchResults = computed(() =>

  this.allLoaded() &&
  this.loadedCount() > 0 &&
  this.visibleCount() === 0

);
  readonly allLoaded = computed(
    () =>
      !this.loading() &&
      !this.loadingMore() &&
      !this.error() &&
      this.loadedCount() >= this.total() &&
      this.hasLoaded(),
  );

  readonly loadProgress = computed(() => {
    if (this.total() === 0) {
      return 0;
    }

    return Math.min(
      100,

      Math.round((this.organisations().length / this.total()) * 100),
    );
  });

  readonly loadedCount = computed(() => this.organisations().length);

  ngOnInit(): void {
    this.initializeQueryParams();

    this.synchronizeSearchWithUrl();

    this.loadOrganisations();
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

    this.updateQueryParams(this.search(), value);
  }

  handleClearFilters(): void {
    this.search.set('');

    this.statusFilter.set('all');

    this.updateQueryParams('', 'all');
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

  loadOrganisations(): void {
    // Prevent duplicate loading operations

    if (this.loading() || this.loadingMore()) {
      return;
    }

    if (this.allLoaded()) {
      return;
    }

    this.error.set(null);

    if (this.organisations().length === 0) {
      this.loading.set(true);
    } else {
      this.loadingMore.set(true);
    }

    this.organisationService
      .getOrganisations(this.nextOffset(), this.batchSize)
      .pipe(
        expand((response) => {
          const nextOffset = response.offset + response.data.length;

          // Stop when all records are retrieved

          if (response.data.length === 0 || nextOffset >= response.total) {
            return EMPTY;
          }

          // Fetch the next batch

          return this.organisationService.getOrganisations(nextOffset, this.batchSize);
        }, 1),

        takeUntilDestroyed(this.destroyRef),

        finalize(() => {
          this.loading.set(false);

          this.loadingMore.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          this.hasLoaded.set(true);

          this.organisations.update((previous) => [...previous, ...response.data]);

          this.total.set(response.total);

          this.nextOffset.set(response.offset + response.data.length);

          this.loading.set(false);

          this.loadingMore.set(this.nextOffset() < response.total);
        },

        error: () => {
          this.error.set('LOAD_FAILED');
        },
      });
  }

  retryLoading(): void {
    this.loadOrganisations();
  }
  reloadOrganisations(): void {
    if (this.loading() || this.loadingMore() || this.showForm()) {
      return;
    }

    this.hasLoaded.set(false);

    this.organisations.set([]);

    this.total.set(0);

    this.nextOffset.set(0);

    this.error.set(null);

    this.loadOrganisations();
  }

  refreshOrganisations(): void {
    if (this.loading() || this.loadingMore()) {
      return;
    }

    this.organisationService.clearCache();

    this.reloadOrganisations();
  }

  private initializeQueryParams(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const search = params.get('search') ?? '';

      const status = params.get('status');

      this.search.set(search);

      if (
        status === 'active' ||
        status === 'inactive' ||
        status === 'suspended' ||
        status === 'unknown'
      ) {
        this.statusFilter.set(status);
      } else {
        this.statusFilter.set('all');
      }
    });
  }

  private updateQueryParams(
    search: string,
    status: OrganisationStatusFilter,
    replaceUrl: boolean = false,
  ): void {
    void this.router.navigate([], {
      relativeTo: this.route,

      queryParams: {
        search: search.trim() || null,

        status: status === 'all' ? null : status,
      },

      queryParamsHandling: 'merge',

      replaceUrl,
    });
  }

  private readonly debouncedSearch$ = toObservable(this.debouncedSearch);

  private synchronizeSearchWithUrl(): void {
    this.debouncedSearch$.pipe(skip(1), takeUntilDestroyed(this.destroyRef)).subscribe((search) => {
      const currentSearch = this.route.snapshot.queryParamMap.get('search') ?? '';

      if (
        search === this.search().trim().toLowerCase() &&
        search !== currentSearch.trim().toLowerCase()
      ) {
        this.updateQueryParams(search, this.statusFilter(), true);
      }
    });
  }

  openForm(): void {
    if (!this.allLoaded() || this.loading() || this.loadingMore()) {
      return;
    }

    this.createSuccess.set(false);

    this.createError.set(false);

    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }

  handleCreateOrganisation(input: CreateOrganisationInput): void {
    if (!this.allLoaded() || this.loading() || this.loadingMore()) {
      return;
    }

    this.createError.set(false);

    try {
      const organisation = this.organisationService.createOrganisation(input, this.organisations());

      this.organisations.update((previous) => [...previous, organisation]);

      this.total.update((total) => total + 1);

      this.nextOffset.update((offset) => offset + 1);

      this.createSuccess.set(true);

      this.closeForm();
    } catch {
      this.createError.set(true);
    }
  }
}

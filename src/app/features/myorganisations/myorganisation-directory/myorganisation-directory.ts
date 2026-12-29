import { Component, OnInit, DestroyRef, inject, signal, computed } from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { finalize } from 'rxjs';

import { OrganisationService } from '../../../core/services/organisation';

import { Organisation } from '../../../core/models/organisation.model';

@Component({
  selector: 'app-organisation-directory',

  standalone: true,

  imports: [],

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
}

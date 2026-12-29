import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

import { OrganisationStatusFilter } from '../../../core/models/organisation.model';
import text from '../../../core/i18n/en.json';
@Component({
  selector: 'app-organisation-filters',
  standalone: true,
  imports: [],
  templateUrl: './organisation-filters.html',
  styleUrl: './organisation-filters.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganisationFiltersComponent {
  readonly search = input.required<string>();

  readonly text = text;

  readonly status = input.required<OrganisationStatusFilter>();

  readonly searchChange = output<string>();

  readonly statusChange = output<OrganisationStatusFilter>();

  readonly clearFilters = output<void>();

  handleSearch(event: Event): void {
    const element = event.target as HTMLInputElement;

    this.searchChange.emit(element.value);
  }

  handleStatus(event: Event): void {
    const element = event.target as HTMLSelectElement;

    const value = element.value;

    if (
      value === 'all' ||
      value === 'active' ||
      value === 'inactive' ||
      value === 'suspended' ||
      value === 'unknown'
    ) {
      this.statusChange.emit(value);
    }
  }
}

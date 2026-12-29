import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

import { DatePipe, DecimalPipe } from '@angular/common';

import {
  Organisation,
  OrganisationSort,
  OrganisationSortField,
} from '../../../core/models/organisation.model';

import text from '../../../core/i18n/en.json';

@Component({
  selector: 'app-organisation-table',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  templateUrl: './organisation-table.html',
  styleUrl: './organisation-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganisationTableComponent {
  readonly text = text;

  readonly organisations = input.required<readonly Organisation[]>();

  readonly sort = input<OrganisationSort | null>(null);

  readonly sortChange = output<OrganisationSortField>();

  requestSort(field: OrganisationSortField): void {
    this.sortChange.emit(field);
  }

  getAriaSort(field: OrganisationSortField): 'ascending' | 'descending' | null {
    const current = this.sort();

    if (current?.field !== field) {
      return null;
    }

    return current.direction === 'asc' ? 'ascending' : 'descending';
  }
}

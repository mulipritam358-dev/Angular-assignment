import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

import { DatePipe, TitleCasePipe, DecimalPipe } from '@angular/common';

import {
  Organisation,
  OrganisationSort,
  OrganisationSortField
} from '../../../core/models/organisation.model';
@Component({
  selector: 'app-organisation-table',
  standalone: true,
  imports: [DatePipe, TitleCasePipe, DecimalPipe],
  templateUrl: './organisation-table.html',
  styleUrl: './organisation-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganisationTableComponent {
  readonly organisations = input.required<readonly Organisation[]>();

  readonly sortChange = output<OrganisationSortField>();

  requestSort(field: OrganisationSortField): void {
    this.sortChange.emit(field);
  }

  readonly sort =
  input<OrganisationSort | null>(null);


getAriaSort(
  field: OrganisationSortField
): 'ascending' | 'descending' | null {

  const current = this.sort();

  if (current?.field !== field) {
    return null;
  }

  return current.direction === 'asc'
    ? 'ascending'
    : 'descending';

}
}

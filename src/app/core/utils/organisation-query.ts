import {
  Organisation,
  OrganisationStatusFilter,
  OrganisationSort,
} from '../models/organisation.model';

export function filterOrganisations(
  organisations: readonly Organisation[],
  search: string,
  status: OrganisationStatusFilter,
): Organisation[] {
  const query = search.trim().toLowerCase();

  return organisations.filter((org) => {
    const matchesSearch = query === '' || (org.name ?? '').toLowerCase().includes(query);

    const matchesStatus = status === 'all' || org.status === status;

    return matchesSearch && matchesStatus;
  });
}

export function sortOrganisations(
  organisations: readonly Organisation[],
  sort: OrganisationSort | null,
): Organisation[] {
  if (!sort) {
    return [...organisations];
  }

  const direction = sort.direction === 'asc' ? 1 : -1;

  return [...organisations].sort((a, b) => {
    const first = a[sort.field];
    const second = b[sort.field];

    // Missing values always appear last

    if (first === null && second === null) {
      return 0;
    }

    if (first === null) {
      return 1;
    }

    if (second === null) {
      return -1;
    }

    // Sort organisation names

    if (typeof first === 'string' && typeof second === 'string') {
      return direction * first.localeCompare(second, 'en', { sensitivity: 'base' });
    }

    // Sort created dates

    if (first instanceof Date && second instanceof Date) {
      return direction * (first.getTime() - second.getTime());
    }

    return 0;
  });
}

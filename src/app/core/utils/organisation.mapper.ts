
import {
  RawOrganisation,
  Organisation,
  OrganisationStatus
} from '../models/organisation.model';


// 1. Normalize organisation name
function normalizeName(value: unknown): string | null {

  if (typeof value !== 'string') {
    return null;
  }

  const name = value.trim();

  return name.length > 0 ? name : null;
}


// 2. Normalize organisation status
function normalizeStatus(
  value: unknown
): OrganisationStatus {

  if (typeof value !== 'string') {
    return 'unknown';
  }

  const status = value.trim().toLowerCase();

  switch (status) {

    case 'active':
    case 'inactive':
    case 'suspended':
      return status;

    default:
      return 'unknown';
  }
}


// 3. Normalize member count
function normalizeMemberCount(
  value: unknown
): number | null {

  if (
    typeof value !== 'number' &&
    typeof value !== 'string'
  ) {
    return null;
  }

  if (
    typeof value === 'string' &&
    value.trim() === ''
  ) {
    return null;
  }

  const count = Number(value);

  if (!Number.isSafeInteger(count) || count < 0) {
    return null;
  }

  return count;
}


// 4. Normalize owner email
function normalizeOwnerEmail(
  value: unknown
): string | null {

  if (typeof value !== 'string') {
    return null;
  }

  const email = value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email)
    ? email
    : null;
}


// 5. Normalize created date
function normalizeDate(
  value: unknown
): Date | null {

  if (
    typeof value !== 'string' &&
    typeof value !== 'number'
  ) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? null
    : date;
}


// 6. Normalize a single organisation
export function normalizeOrganisation(
  raw: RawOrganisation,
  index: number
): Organisation {

  return {

    rowKey: `${raw.id}-${index}`,

    id: raw.id,

    name: normalizeName(raw.name),

    status: normalizeStatus(raw.status),

    memberCount: normalizeMemberCount(
      raw.memberCount
    ),

    ownerEmail: normalizeOwnerEmail(
      raw.owner?.email
    ),

    createdAt: normalizeDate(raw.createdAt)

  };
}


// 7. Normalize multiple organisations
export function normalizeOrganisations(
  records: RawOrganisation[],
  offset: number = 0
): Organisation[] {

  return records.map((record, index) =>
    normalizeOrganisation(record, offset + index)
  );
}

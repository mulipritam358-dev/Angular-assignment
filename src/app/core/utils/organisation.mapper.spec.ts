import { normalizeOrganisation, normalizeOrganisations } from './organisation.mapper';

import { RawOrganisation } from '../models/organisation.model';

describe('Organisation Mapper', () => {
  const rawOrganisation: RawOrganisation = {
    id: 1,
    name: 'Northwind Traders',
    status: 'active',
    memberCount: 42,
    owner: {
      email: 'ops@northwind.example',
    },
    createdAt: '2024-03-11T09:12:00Z',
  };

  // Test Case 1: Uppercase Status

  it('should normalize uppercase status', () => {
    const result = normalizeOrganisation(
      {
        ...rawOrganisation,
        status: 'ACTIVE',
      },
      0,
    );

    expect(result.status).toBe('active');
  });

  // Test Case 2: String Member Count

  it('should convert string member count to number', () => {
    const result = normalizeOrganisation(
      {
        ...rawOrganisation,
        memberCount: '12',
      },
      0,
    );

    expect(result.memberCount).toBe(12);
  });

  // Test Case 3: Negative Member Count

  it('should handle negative member count', () => {
    const result = normalizeOrganisation(
      {
        ...rawOrganisation,
        memberCount: -1,
      },
      0,
    );

    expect(result.memberCount).toBeNull();
  });

  // Test Case 4: Duplicate Organisation IDs

  it('should generate unique row keys for duplicate IDs', () => {
    const records: RawOrganisation[] = [
      {
        ...rawOrganisation,
        id: 42,
        name: 'Globex Corporation',
      },

      {
        ...rawOrganisation,
        id: 42,
        name: 'Globex Corporation Ltd',
      },
    ];

    const result = normalizeOrganisations(records);

    expect(result.length).toBe(2);

    expect(result[0].rowKey).not.toBe(result[1].rowKey);
  });
});

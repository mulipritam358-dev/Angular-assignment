import { filterOrganisations } from './organisation-query';

import { Organisation } from '../models/organisation.model';

describe('Organisation Query', () => {
  const organisations: Organisation[] = [
    {
      rowKey: '1-0',
      id: 1,
      name: 'Northwind Traders',
      status: 'active',
      memberCount: 42,
      ownerEmail: 'ops@northwind.example',
      createdAt: new Date('2024-03-11'),
    },

    {
      rowKey: '2-1',
      id: 2,
      name: 'Globex Corporation',
      status: 'suspended',
      memberCount: 7,
      ownerEmail: 'hq@globex.example',
      createdAt: new Date('2023-11-30'),
    },
  ];

  // Test Case 5: Case-Insensitive Search

  it('should perform case-insensitive search', () => {
    const result = filterOrganisations(organisations, 'NORTHWIND', 'all');

    expect(result.length).toBe(1);

    expect(result[0].name).toBe('Northwind Traders');
  });

  // Test Case 6: Status Filtering

  it('should filter organisations by status', () => {
    const result = filterOrganisations(organisations, '', 'suspended');

    expect(result.length).toBe(1);

    expect(result[0].status).toBe('suspended');
  });
});

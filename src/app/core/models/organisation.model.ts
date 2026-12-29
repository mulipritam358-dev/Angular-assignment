export interface RawOrganisation {
  id: number;
  name: string | null;
  status: string | null;
  memberCount: number | string | null;
  owner?: {
    email: string;
  };
  createdAt: string | number;
}

export type OrganisationStatus = 'active' | 'inactive' | 'suspended' | 'unknown';

export interface Organisation {
  rowKey: string;
  id: number;
  name: string | null;
  status: OrganisationStatus;
  memberCount: number | string | null;
  ownerEmail: string | null;
  createdAt: Date | null;
}

export interface OrganisationListResponse {
  data: Organisation[];
  total: number;
  offset: number;
  limit: number;
}

export type OrganisationStatusFilter =
  OrganisationStatus | 'all';

export type OrganisationSortField =
  'name' | 'createdAt';

export type SortDirection =
  'asc' | 'desc';

export interface OrganisationSort {
  field: OrganisationSortField;
  direction: SortDirection;
}

export interface CreateOrganisationInput {
  name: string;
  status: 'active' | 'inactive' | 'suspended'; 
  ownerEmail: string;
  memberCount: number | null
}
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
  ownerEmail: string | null
  createdAt: Date | null;
}
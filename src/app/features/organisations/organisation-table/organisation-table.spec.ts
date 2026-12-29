import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisationTable } from './organisation-table';

describe('OrganisationTable', () => {
  let component: OrganisationTable;
  let fixture: ComponentFixture<OrganisationTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationTable],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisationTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

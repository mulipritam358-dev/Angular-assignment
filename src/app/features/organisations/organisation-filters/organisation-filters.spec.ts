import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisationFilters } from './organisation-filters';

describe('OrganisationFilters', () => {
  let component: OrganisationFilters;
  let fixture: ComponentFixture<OrganisationFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisationFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

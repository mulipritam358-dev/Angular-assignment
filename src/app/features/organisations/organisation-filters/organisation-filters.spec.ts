import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisationFiltersComponent } from './organisation-filters';

describe('OrganisationFiltersComponent', () => {
  let component: OrganisationFiltersComponent;
  let fixture: ComponentFixture<OrganisationFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationFiltersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisationFiltersComponent);
    fixture.componentRef.setInput('search', '');
    fixture.componentRef.setInput('status', 'all');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

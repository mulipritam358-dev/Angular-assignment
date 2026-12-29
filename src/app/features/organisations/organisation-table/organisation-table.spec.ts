import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisationTableComponent } from './organisation-table';

describe('OrganisationTableComponent', () => {
  let component: OrganisationTableComponent;
  let fixture: ComponentFixture<OrganisationTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisationTableComponent);
    fixture.componentRef.setInput('organisations', []);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

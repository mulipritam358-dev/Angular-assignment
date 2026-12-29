import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisationFormComponent } from './organisation-form';

describe('OrganisationFormComponent', () => {
  let component: OrganisationFormComponent;
  let fixture: ComponentFixture<OrganisationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisationFormComponent);
    fixture.componentRef.setInput('organisations', []);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

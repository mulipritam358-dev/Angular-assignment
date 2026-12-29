import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OrganisationDirectoryComponent } from './myorganisation-directory';

describe('OrganisationDirectoryComponent', () => {
  let component: OrganisationDirectoryComponent;
  let fixture: ComponentFixture<OrganisationDirectoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationDirectoryComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisationDirectoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

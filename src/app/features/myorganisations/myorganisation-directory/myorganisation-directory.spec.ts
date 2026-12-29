import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyorganisationDirectory } from './myorganisation-directory';

describe('MyorganisationDirectory', () => {
  let component: MyorganisationDirectory;
  let fixture: ComponentFixture<MyorganisationDirectory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyorganisationDirectory],
    }).compileComponents();

    fixture = TestBed.createComponent(MyorganisationDirectory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

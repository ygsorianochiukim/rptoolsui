import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Diagrams } from './diagrams';

describe('Diagrams', () => {
  let component: Diagrams;
  let fixture: ComponentFixture<Diagrams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Diagrams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Diagrams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

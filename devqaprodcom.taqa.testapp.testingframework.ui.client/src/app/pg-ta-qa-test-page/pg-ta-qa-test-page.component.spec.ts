import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgTaQaTestPageComponent } from './pg-ta-qa-test-page.component';

describe('PgTaQaTestPageComponent', () => {
  let component: PgTaQaTestPageComponent;
  let fixture: ComponentFixture<PgTaQaTestPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgTaQaTestPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgTaQaTestPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

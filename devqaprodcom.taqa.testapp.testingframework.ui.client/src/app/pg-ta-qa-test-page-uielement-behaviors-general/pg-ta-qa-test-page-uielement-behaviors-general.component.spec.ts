import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgTaQaTestPageUielementBehaviorsGeneralComponent } from './pg-ta-qa-test-page-uielement-behaviors-general.component';

describe('PgTaQaTestPageUielementBehaviorsGeneralComponent', () => {
  let component: PgTaQaTestPageUielementBehaviorsGeneralComponent;
  let fixture: ComponentFixture<PgTaQaTestPageUielementBehaviorsGeneralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PgTaQaTestPageUielementBehaviorsGeneralComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PgTaQaTestPageUielementBehaviorsGeneralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

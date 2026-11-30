import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RunningWorkMap } from './running-work-map';

describe('RunningWorkMap', () => {
  let component: RunningWorkMap;
  let fixture: ComponentFixture<RunningWorkMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RunningWorkMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RunningWorkMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

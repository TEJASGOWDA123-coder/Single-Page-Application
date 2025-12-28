import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeopleDelete } from './people-delete';

describe('PeopleDelete', () => {
  let component: PeopleDelete;
  let fixture: ComponentFixture<PeopleDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeopleDelete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeopleDelete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

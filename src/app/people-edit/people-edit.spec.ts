import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeopleEdit } from './people-edit';

describe('PeopleEdit', () => {
  let component: PeopleEdit;
  let fixture: ComponentFixture<PeopleEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeopleEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeopleEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

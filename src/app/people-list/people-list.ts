import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PeopleService } from '../services/people.service';
import { Person } from '../models/person';

@Component({
  selector: 'app-people-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './people-list.html',
  styleUrl: './people-list.css',
})
export class PeopleList implements OnInit {
  people: Person[] = [];

  constructor(
    private peopleService: PeopleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPeople();
    this.peopleService.people$.subscribe(people => {
      this.people = people;
    });
  }

  loadPeople(): void {
    this.people = this.peopleService.getAllPeople();
  }

  editPerson(id: number): void {
    this.router.navigate(['/edit', id]);
  }

  deletePerson(id: number): void {
    this.router.navigate(['/delete', id]);
  }
}

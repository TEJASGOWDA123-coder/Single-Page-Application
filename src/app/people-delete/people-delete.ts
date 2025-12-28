import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PeopleService } from '../services/people.service';
import { Person } from '../models/person';

@Component({
  selector: 'app-people-delete',
  imports: [CommonModule, RouterModule],
  templateUrl: './people-delete.html',
  styleUrl: './people-delete.css',
})
export class PeopleDelete implements OnInit {
  person: Person | undefined;
  personId!: number;

  constructor(
    private peopleService: PeopleService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.personId = +this.route.snapshot.paramMap.get('id')!;
    this.person = this.peopleService.getPersonById(this.personId);
    
    if (!this.person) {
      this.router.navigate(['/people']);
    }
  }

  confirmDelete(): void {
    if (this.person) {
      this.peopleService.deletePerson(this.personId);
      this.router.navigate(['/people']);
    }
  }

  cancel(): void {
    this.router.navigate(['/people']);
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root'
})
export class PeopleService {
  private peopleSubject = new BehaviorSubject<Person[]>([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '555-0101', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '555-0102', age: 28 },
    { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com', phone: '555-0103', age: 35 },
    { id: 4, name: 'Alice Williams', email: 'alice.williams@example.com', phone: '555-0104', age: 32 }
  ]);
  
  public people$: Observable<Person[]> = this.peopleSubject.asObservable();

  constructor() {}

  getAllPeople(): Person[] {
    return this.peopleSubject.value;
  }

  getPersonById(id: number): Person | undefined {
    return this.peopleSubject.value.find(p => p.id === id);
  }

  addPerson(person: Omit<Person, 'id'>): void {
    const people = this.peopleSubject.value;
    const newId = people.length > 0 ? Math.max(...people.map(p => p.id)) + 1 : 1;
    const newPerson: Person = { ...person, id: newId };
    this.peopleSubject.next([...people, newPerson]);
  }

  updatePerson(id: number, person: Partial<Person>): boolean {
    const people = this.peopleSubject.value;
    const index = people.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    const updatedPeople = [...people];
    updatedPeople[index] = { ...updatedPeople[index], ...person };
    this.peopleSubject.next(updatedPeople);
    return true;
  }

  deletePerson(id: number): boolean {
    const people = this.peopleSubject.value;
    const index = people.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    const updatedPeople = people.filter(p => p.id !== id);
    this.peopleSubject.next(updatedPeople);
    return true;
  }
}

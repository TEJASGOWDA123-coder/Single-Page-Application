import { Routes } from '@angular/router';
import { PeopleList } from './people-list/people-list';
import { PeopleEdit } from './people-edit/people-edit';
import { PeopleDelete } from './people-delete/people-delete';

export const routes: Routes = [
  { path: '', redirectTo: 'people', pathMatch: 'full' },
  { path: 'people', component: PeopleList },
  { path: 'edit/:id', component: PeopleEdit },
  { path: 'delete/:id', component: PeopleDelete }
];

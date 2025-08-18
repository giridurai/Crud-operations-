import { Routes } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { UserDetailsComponent } from './components/user-details/user-details';
import { UserForm } from './components/user-form/user-form';

export const routes: Routes = [
  { path: '', component: UserList },
  { path: 'user/add', component: UserForm },
  { path: 'user/view/:id', component: UserDetailsComponent },
  { path: 'user/edit/:id', component: UserForm },
];

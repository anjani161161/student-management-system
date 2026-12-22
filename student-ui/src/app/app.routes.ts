import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';
import { StudentDetail } from './components/student-detail/student-detail';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'students', component: StudentList },
  { path: 'students/new', component: StudentForm },
  { path: 'students/edit/:id', component: StudentForm },
  { path: 'students/:id', component: StudentDetail },
  { path: '**', redirectTo: '' }
];

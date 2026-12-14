import { Routes } from '@angular/router';
import { Habits } from './habits/habits';
import { WeekView } from './week-view/week-view';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'week' },
  { path: 'week', component: WeekView, title: 'Week view' },
  { path: 'habits', component: Habits, title: 'Habits' },
];

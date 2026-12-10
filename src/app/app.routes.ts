import { Routes } from '@angular/router';
import { Task1 } from './pages/task1/task1';
import { Task2 } from './pages/task2/task2';

export const routes: Routes = [
    {
        path: '',
        component: Task1
    },
    {
        path:'2',
        component:Task2
    }
];
 
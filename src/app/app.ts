import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task2 } from './pages/task2/task2';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Task2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test1');
}

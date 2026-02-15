import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskFilters } from './components/task-filters/task-filters';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskFilters],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  protected title = 'task-flow';
}

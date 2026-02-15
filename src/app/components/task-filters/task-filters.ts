import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-filters',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-filters.html',
  styleUrl: './task-filters.scss',
})

export class TaskFilters {
  // Task service injection to apply filters
  constructor(private taskService: TaskService) {}

  // Method that applies a filter (all, pending, completed)
  // Call the service to update the task list according to the selected filter
  setFilter(filter: string) {
    this.taskService.filterTasks(filter);
  }
}

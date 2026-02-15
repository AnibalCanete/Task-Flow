import { Component, Input } from '@angular/core';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task-service';
import { Router } from '@angular/router';
import { CommonModule, DatePipe, SlicePipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, SlicePipe, DatePipe, TitleCasePipe],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})

export class TaskItem {
  // Receives a task as Input
  @Input()
  task! : Task;

  // Task service and router injection for browsing
  constructor(private taskService: TaskService, private router: Router) {}

  // Navigate to the edit view for the task
  editTask() {
    this.router.navigate(["/edit", this.task.id]);
  }

  // Delete the task after confirming with the user
  deleteTask() {
    if (confirm(`Delete Task "${this.task.title}"?`)) {
      this.taskService.deleteTask(this.task.id);
    }
  }

  // Change the task completion status
  toggleCompleted(event: Event) {
    // It is used to prevent the event from affecting other elements
    event.stopPropagation();
    this.taskService.toggleCompleted(this.task.id);
  }
}

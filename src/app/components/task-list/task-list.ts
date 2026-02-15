import { Component, OnInit } from '@angular/core';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task-service';
import { TaskItem } from '../task-item/task-item';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItem, CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})

export class TaskList implements OnInit {
  // List of tasks that will be displayed in the view
  tasks: Task[] = [];

  // Feedback message that is temporarily displayed to the user
  feedBackMessage = "";

  // Injecting the task service to access the logic
  constructor(private taskService: TaskService) {}

  // Lifecycle: It is executed when the component is initialized
  ngOnInit(): void {
    // Subscribe to the observable of filtered tasks to keep the list updated
    this.taskService.filteredTasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
    // It obtains the feedback message from the service
    this.feedBackMessage =  this.taskService.getFeedBack();
    // If theres is a message, it automatically clears it after 3 seconds
    if (this.feedBackMessage) {
      setTimeout(() => {
        this.feedBackMessage = "";
        this.taskService.setFeedBack("");
      }, 3000);
    }
  }

  // The tracking method for @for helps identify each task by its ID
  trackTask(index: number, task: Task): string {
    return task.id;
  }
}

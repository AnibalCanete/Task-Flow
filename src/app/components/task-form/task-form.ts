import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})

export class TaskForm implements OnInit {
  // Indicates whether the form is in edit mode
  isEditMode = false;

  // Task item to be sent to the service
  taskSend? : Task;

  // Definition of the reactive form with validations
  form = new FormGroup({
    title: new FormControl("", [Validators.required, Validators.minLength(3)]),
    description: new FormControl("", [Validators.maxLength(200)]),
    priority: new FormControl("low", [Validators.required]),
  });

  // Dependency injection: task service, router and hotpath
  constructor(private taskService: TaskService, private router: Router, private route: ActivatedRoute) {}

  // Lifecycle: it runs when the component starts
  ngOnInit(): void {
    // Get the task ID
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.isEditMode = true;
      // Look for the corresponding task in the service
      const task = this.taskService.getTasks().find(t => t.id === id);
      if (task) {
        // Fill out the form with details of the task found
        this.form.patchValue({
          title: task.title,
          description: task.description,
          priority: task.priority,
        });
        this.taskSend = task
      }
    }
  }

  // Build a Task object from the form values
  onSubmit(): Task {
    this.taskSend = {
      id: this.taskSend ? this.taskSend.id : Math.random().toString(),
      title: this.form.value.title!,
      description: this.form.value.description!,
      priority: this.form.value.priority! as "low" | "medium" | "high",
      completed: this.taskSend ? this.taskSend.completed : false,
      createdAt: this.taskSend ? this.taskSend.createdAt : new Date(),
      updateAt: new Date(),
    }
    return this.taskSend;
  }

  // Create a new task and redirect to the home page
  createTask() {
    this.taskService.createTask(this.onSubmit());
    this.taskService.setFeedBack("✅ Task Successfully Created");
    console.log(this.taskSend);
    this.router.navigate(["/"]);
  }

  // Update an existing task and redirect to the home page
  updateTask() {
    this.taskService.updateTask(this.onSubmit());
    this.taskService.setFeedBack("✅ Task Successfully Updated")
    console.log(this.taskSend);
    this.router.navigate(["/"]);
  }

  // Controls the visibility of the deletion confirmation box
  showConfirm = false;

  // Activate deletion confirmation
  deleteTask() {
    this.showConfirm = true;
  }

  // Confirm the task deletion and redirect to the home page
  confirmDelete() {
    if (this.taskSend) {
      this.taskService.deleteTask(this.taskSend.id);
      this.taskService.setFeedBack("✅ Task Successfully Deleted");
      this.router.navigate(["/"]);
    }
    this.showConfirm = false;
  }

  // Cancel deletion confirmation
  cancelDelete() {
    this.showConfirm = false;
  }
}

import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class TaskService {
  // Main list of tasks in memory
  tasks: Task[] = [];

  // Subject that keeps the tasks filtered and allows other components to subscribe
  private filteredTasksSubject = new BehaviorSubject<Task[]>([]);
  filteredTasks$ = this.filteredTasksSubject.asObservable();

  constructor() {
    // When the services starts, it attemps to load tasks from LocalStorage
    const tasksRaw = localStorage.getItem("tasks");
    if (tasksRaw) {
      try {
        // If they exist, it parses them as JSON
        this.tasks = JSON.parse(tasksRaw) as Task[];
      } catch(error) {
        // If there is an error while parsing, initialize to empty and save to LocalStorage
        console.error("Error Parsing Tasks From LocalStorage", error);
        this.tasks = [];
        this.updateLocalStorage();
      }
    } else {
      // if there is nothing in LocalStorage, initialize it to empty and save
      this.tasks = [];
      this.updateLocalStorage();
    }
    // Update the observable with the initial list
    this.filteredTasksSubject.next(this.tasks);
  }

  // Save current tasks to LocalStorage
  updateLocalStorage() {
    const dataJSON = JSON.stringify(this.tasks);
    localStorage.setItem("tasks", dataJSON);
  }

  // It returns all tasks and ensures they are synchronized with LocalStorage
  getTasks(): Task[] {
    this.updateLocalStorage();
    return this.tasks;
  }

  // Filter tasks by status: all, pending, or completed
  filterTasks(filter: string) {
    if (filter === "all") {
      this.filteredTasksSubject.next(this.tasks);
    } else if (filter === "pending") {
      this.filteredTasksSubject.next(this.tasks.filter(t => !t.completed));
    } else if (filter === "completed") {
      this.filteredTasksSubject.next(this.tasks.filter(t => t.completed));
    }
  }

  // Create a new task and update the list
  createTask(newTask: Task): Task[] {
    this.tasks.push(newTask);
    this.updateLocalStorage();
    this.filterTasks("all");
    return this.tasks;
  }

  // Update an existing task based on its ID
  updateTask(taskUpdate: Task) {
    const index = this.tasks.findIndex((task) => task.id === taskUpdate.id);
    if (index === -1) {
      console.log("Index Does Not Exists");
    } else {
      taskUpdate.updateAt = new Date();
      this.tasks[index] = taskUpdate;
      this.updateLocalStorage();
      this.filterTasks("all");
    }
  }

  // Delete a task by ID
  deleteTask(id: string) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      console.log("Index Does Not Exists");
    } else {
      this.tasks.splice(index, 1);
      this.updateLocalStorage();
      this.filterTasks("all");
    }
  }

  // Change the completion status of a task
  toggleCompleted(id: string) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      task.updateAt = new Date();
      this.updateLocalStorage();
      this.filterTasks("all");
    }
  }

  // Feedback message to show to the user
  feedBackMessage = "";

  // Setter for feedback message
  setFeedBack(msg: string) {
    this.feedBackMessage = msg;
  }

  // Getter for the feedback message
  getFeedBack(): string {
    return this.feedBackMessage;
  }

}

import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';

export const routes: Routes = [
  {
    path: "", // Root Route
    component: TaskList, // Render the TaskList component
    title: "Home Page" // Page title
  },
  {
    path: "create", // Path to create a new task
    component: TaskForm, // Render the task form
    title: "Create New Task" // Page title
  },
  {
    path: "edit/:id", // Path to edit a task (receives the id as a parameter)
    component: TaskForm, // Render the same form but in edit mode
    title: "Edit Task" // Page title
  }
];

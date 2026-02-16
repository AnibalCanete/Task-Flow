import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskItem } from './task-item';
import { Task } from '../../models/task.model';

describe('TaskItem', () => {
  let component: TaskItem;
  let fixture: ComponentFixture<TaskItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskItem);
    component = fixture.componentInstance;

    const mockTask: Task = {
      id: "1",
      title: "Test Task",
      description: "This is a Test Task",
      priority: "low",
      completed: false,
      createdAt: new Date(),
      updateAt: new Date()
    }
    component.task = mockTask;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

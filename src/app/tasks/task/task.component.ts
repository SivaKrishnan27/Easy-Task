import { Component,Input, inject } from '@angular/core';

import { type Task } from './task.module';
import { TasksServices as TasksService } from '../tasks.services';
@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input({required:true}) task!: Task;
  private tasksService=inject(TasksService);

  onCompleteTask() {
    this.tasksService.RemoveTask(this.task.id);
  }
}

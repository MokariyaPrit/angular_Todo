import { Component, computed, inject, signal } from '@angular/core';

import { TaskItemComponent } from './task-item/task-item.component';
import { TasksServies } from '../task.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent,CommonModule],
})
export class TasksListComponent {

  private tasksServies = inject(TasksServies)

  selectedFilter = signal<string>('all');
  // tasks = this.tasksServies.allTask;
  tasks = computed(()=>{
  switch(this.selectedFilter()){
    case 'all':
              console.log("all")
      return this.tasksServies.allTask();
      case 'open':
        console.log("open")
        return this.tasksServies.allTask().filter((task=> task.status === "OPEN"));
        case 'in-progress':
                  console.log("IN_PROGRESS")
        return this.tasksServies.allTask().filter((task=> task.status === "IN_PROGRESS"));
          case 'done':
                    console.log("DONE")

        return this.tasksServies.allTask().filter((task=> task.status === "DONE"));
        default:
                  console.log("default")

          return this.tasksServies.allTask();
  }   
  })

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }


}

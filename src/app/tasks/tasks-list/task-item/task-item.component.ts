import { Component, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Task, TaskStatus } from '../../task.model';
import { TasksServies } from '../../task.service';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.css',
})

export class TaskItemComponent {
  private tasksServies = inject(TasksServies);

  task = input.required<Task>();

  isEditing = false;
  editTitle = '';
  editDescription = '';

  taskStatus = computed(() => {
    switch (this.task().status) {
      case 'OPEN':
        return 'Open';
      case 'IN_PROGRESS':
        return 'Working on it';
      case 'DONE':
        return 'Completed';
      default:
        return 'Open';
    }
  });

  onChangeTaskStatus(taskId: string, status: string) {
    let newStatus: TaskStatus = 'OPEN';
    switch (status) {
      case 'open':
        newStatus = 'OPEN';
        break;
      case 'in-progress':
        newStatus = 'IN_PROGRESS';
        break;
      case 'done':
        newStatus = 'DONE';
        break;
    }
    this.tasksServies.updateTaskServiecs(taskId, newStatus);
  }

  delete(id: string) {
    this.tasksServies.onDelete(id);
  }

  startEdit() {
    this.isEditing = true;
    this.editTitle = this.task().title;
    this.editDescription = this.task().description;
  }

  saveEdit() {
    this.tasksServies.editTask(this.task().id, {
      title: this.editTitle,
      description: this.editDescription,
    });
    this.isEditing = false;
  }

  cancelEdit() {
    this.isEditing = false;
  }
}

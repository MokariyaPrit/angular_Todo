import { Component, ElementRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksServies } from '../task.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  private formEl = viewChild<ElementRef<HTMLFormElement>>('form');
  // constructor(){
  //   this.taskssevices = new TasksServies()
  // }

  constructor(private taskssevices:TasksServies){
  }

  onAddTask(title: string, description: string) {
    this.taskssevices.addTask(title,description)
    this.formEl()?.nativeElement.reset();
  }
}

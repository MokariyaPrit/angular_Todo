import {  Injectable, signal } from "@angular/core";
import { Task } from "./task.model";


@Injectable({
    providedIn:'root'
})
export class TasksServies {

   private tasks = signal<Task[]>([])

    allTask = this.tasks.asReadonly() 

    addTask(title:string,description:string){
        const newTask:Task = {
            id:Math.random().toString(),
            status:"OPEN",
            title:title,
            description:description
        }
        this.tasks.update((oldTask)=>[...oldTask,newTask])
    }

    updateTaskServiecs(taskId: string, newStatus: Task["status"]) {
        this.tasks.update((oldtask) =>
            oldtask.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );
    }

    onDelete(id: string): void {
        this.tasks.update(tasks => tasks.filter(task => task.id !== id));
    }
    
   
editTask(taskId: string, updatedData: { title?: string; description?: string }) {
  this.tasks.update((oldTasks) =>
    oldTasks.map((task) =>
      task.id === taskId
        ? { ...task, ...updatedData }
        : task
    )
  );
}
}
import { Component } from '@angular/core'
import { Task } from './models/task.model'

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  tasks: Task[] = []

  filter = 'all'

  addTask(task: Task){
    this.tasks.push(task)
  }

  deleteTask(id:number){
    this.tasks = this.tasks.filter(t => t.id !== id)
  }

  completeTask(id:number){
    this.tasks = this.tasks.map(task =>
      task.id === id
      ? {...task, completed: !task.completed}
      : task
    )
  }

  get filteredTasks(){

    if(this.filter === 'completed')
      return this.tasks.filter(t => t.completed)

    if(this.filter === 'pending')
      return this.tasks.filter(t => !t.completed)

    return this.tasks
  }

  get total(){
    return this.tasks.length
  }

  get completed(){
    return this.tasks.filter(t => t.completed).length
  }

  get pending(){
    return this.tasks.filter(t => !t.completed).length
  }

  sortByPriority(){

    const order = { Alta:1, Media:2, Baja:3 }

    this.tasks.sort((a,b)=>
      order[a.priority as keyof typeof order] -
      order[b.priority as keyof typeof order]
    )

  }

  sortByStatus(){

    this.tasks.sort((a,b)=>
      Number(b.completed) - Number(a.completed)
    )

  }

}
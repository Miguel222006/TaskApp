import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-input.component.html',
  styleUrls: ['./task-input.component.scss']
})
export class TaskInputComponent {
  @Output() newTask = new EventEmitter<any>();

  taskName: string = '';
  taskStatus: string = '';
  taskDescription: string = '';

  addTask() {
    if (this.taskName.trim()) {
      this.newTask.emit({
        id: Date.now(),
        name: this.taskName,
        status: this.taskStatus,
        description: this.taskDescription
      });
      this.clearInputs();
    }
  }

  clearInputs() {
    this.taskName = '';
    this.taskStatus = '';
    this.taskDescription = '';
  }
}
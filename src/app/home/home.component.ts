
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true, // Indicates this is a standalone component
  imports: [CommonModule, RouterModule], // Import RouterModule here
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  employees = [
    { id: 1, name: 'John Doe', department: 'HR' },
    { id: 2, name: 'Jane Smith', department: 'Finance' },
    { id: 3, name: 'Alice Johnson', department: 'IT' }
  ];
}
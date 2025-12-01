import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule

import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-details',

  standalone: true, // Indicates this is a standalone component
  imports: [CommonModule], // Import CommonModule here
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {
  employee: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const employeeId = this.route.snapshot.paramMap.get('id');
    // Mock data for demonstration
    const employees = [
      { id: 1, name: 'John Doe', address: '123 Main St, Springfield' },
      { id: 2, name: 'Jane Smith', address: '456 Elm St, Shelbyville' },
      { id: 3, name: 'Alice Johnson', address: '789 Oak St, Ogdenville' }
    ];
    this.employee = employees.find(emp => emp.id === Number(employeeId));
    console.log('Employee Details:', this.employee); // Debugging line
  }
}

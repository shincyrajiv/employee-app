import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'EmployeeApp';

  employees = [
    { id: 1, name: 'John Doe', department: 'HR', address: '123 Main St, Springfield' },
    { id: 2, name: 'Jane Smith', department: 'Finance', address: '456 Elm St, Shelbyville' },
    { id: 3, name: 'Alice Johnson', department: 'IT', address: '789 Oak St, Ogdenville' }
  ];
}

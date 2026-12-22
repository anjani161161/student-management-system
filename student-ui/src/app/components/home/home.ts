import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private service = inject(StudentService);

  total = signal(0);
  courses = signal(0);
  error = signal('');

  ngOnInit() {
    this.service.getAll({ page: 1, pageSize: 1 }).subscribe({
      next: res => this.total.set(res.totalCount),
      error: () => this.error.set('Could not reach the API on port 5163.')
    });

    this.service.getCourses().subscribe({
      next: list => this.courses.set(list.length),
      error: () => this.error.set('Could not reach the API on port 5163.')
    });
  }
}

import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-student-list',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  private service = inject(StudentService);

  students = signal<Student[]>([]);
  courses = signal<Course[]>([]);
  loading = signal(true);
  error = signal('');

  search = '';
  selectedCourseId: number | null = null;
  page = signal(1);
  pageSize = 5;
  totalCount = signal(0);

  totalPages = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize)));

  ngOnInit() {
    this.service.getCourses().subscribe({
      next: data => this.courses.set(data)
    });
    this.load();
  }

  load() {
    this.loading.set(true);
    this.service.getAll({
      search: this.search,
      courseId: this.selectedCourseId,
      page: this.page(),
      pageSize: this.pageSize
    }).subscribe({
      next: res => {
        this.students.set(res.items);
        this.totalCount.set(res.totalCount);
        this.error.set('');
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load students. Is the API running on port 5163?');
        this.loading.set(false);
      }
    });
  }

  onFilterChange() {
    this.page.set(1);
    this.load();
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.load();
    }
  }

  nextPage() {
    if (this.page() < this.totalPages()) {
      this.page.update(p => p + 1);
      this.load();
    }
  }

  remove(s: Student) {
    if (!confirm(`Delete ${s.name}?`)) return;
    this.service.delete(s.id!).subscribe(() => this.load());
  }
}

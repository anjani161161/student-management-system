import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {
  private service = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id = signal<number | null>(null);
  loaded = signal(false);
  error = signal('');
  courses = signal<Course[]>([]);

  student: Student = {
    name: '',
    email: '',
    courseId: 1,
    enrollmentDate: new Date().toISOString().slice(0, 10)
  };

  ngOnInit() {
    this.service.getCourses().subscribe({
      next: list => this.courses.set(list),
      error: () => this.error.set('Could not load courses.')
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id.set(+idParam);
      this.service.getById(+idParam).subscribe({
        next: s => {
          this.student = { ...s, enrollmentDate: s.enrollmentDate.slice(0, 10) };
          this.loaded.set(true);
        },
        error: () => this.error.set('Student not found.')
      });
    } else {
      this.loaded.set(true);
    }
  }

  save() {
    const observer = {
      next: () => this.router.navigate(['/students']),
      error: () => this.error.set('Could not save. Please check all fields.')
    };
    const id = this.id();
    if (id) {
      this.service.update(id, { ...this.student, id }).subscribe(observer);
    } else {
      this.service.create({ ...this.student }).subscribe(observer);
    }
  }

  cancel() {
    this.router.navigate(['/students']);
  }
}

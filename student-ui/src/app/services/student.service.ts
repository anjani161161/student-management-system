import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';
import { Course } from '../models/course.model';
import { PagedResult } from '../models/paged-result.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5163/api/students';
  private coursesUrl = 'http://localhost:5163/api/courses';

  getAll(options?: {
    search?: string;
    courseId?: number | null;
    page?: number;
    pageSize?: number;
  }): Observable<PagedResult<Student>> {
    let params = new HttpParams();
    if (options?.search?.trim()) params = params.set('search', options.search.trim());
    if (options?.courseId) params = params.set('courseId', options.courseId);
    if (options?.page) params = params.set('page', options.page);
    if (options?.pageSize) params = params.set('pageSize', options.pageSize);

    return this.http.get<PagedResult<Student>>(this.apiUrl, { params });
  }

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.coursesUrl);
  }

  getById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/${id}`);
  }

  create(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  update(id: number, student: Student): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, student);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

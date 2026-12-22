import { Course } from './course.model';

export interface Student {
  id?: number;
  name: string;
  email: string;
  courseId: number;
  course?: Course;
  enrollmentDate: string;
}

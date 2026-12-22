using Microsoft.EntityFrameworkCore;
using StudentApi.Models;

namespace StudentApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Student> Students => Set<Student>();
    public DbSet<Course> Courses => Set<Course>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Course>().HasData(
            new Course { Id = 1, Code = "CS101", Title = "B.Tech CSE", Credits = 4 },
            new Course { Id = 2, Code = "CA102", Title = "BCA", Credits = 3 },
            new Course { Id = 3, Code = "CA201", Title = "MCA", Credits = 4 },
            new Course { Id = 4, Code = "IT105", Title = "B.Tech IT", Credits = 4 }
        );

        modelBuilder.Entity<Student>().HasData(
            new Student { Id = 1, Name = "Rahul Sharma", Email = "rahul@example.com", CourseId = 1, EnrollmentDate = new DateTime(2024, 7, 15) },
            new Student { Id = 2, Name = "Priya Verma",  Email = "priya@example.com", CourseId = 2, EnrollmentDate = new DateTime(2024, 8, 1) },
            new Student { Id = 3, Name = "Aman Gupta",   Email = "aman@example.com",  CourseId = 3, EnrollmentDate = new DateTime(2025, 1, 10) }
        );
    }
}

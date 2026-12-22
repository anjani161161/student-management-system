# Student Management System

Full-stack Student Management System built with **ASP.NET Core Web API (.NET 10, EF Core, SQLite)** and **Angular 22**, featuring relational Courses, DTO/service-layer architecture, server-side search, filtering, and pagination.

## Run Backend
cd StudentApi
dotnet ef database update
dotnet run

API runs at `http://localhost:5163/api/students`.

## Run Frontend
cd student-ui
npm install
ng serve

App runs at `http://localhost:4200`.

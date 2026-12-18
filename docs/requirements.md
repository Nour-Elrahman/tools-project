# Requirements Document: Student Course Registration System

## 1. Purpose
A simple system that lets an administrator manage students and courses and register students in courses. It is a command-line application written in JavaScript.

## 2. Functional requirements

| ID | Requirement | Rules |
|---|---|---|
| FR1 | Add a student | Id and name are required. The name cannot be only spaces. The id must be unique. |
| FR2 | Add a course | Code and name are required. The code must be unique. Capacity must be a positive whole number (default 30). |
| FR3 | Display available courses | Shows only courses that still have free seats, with enrolled/capacity. |
| FR4 | Register a student in a course | The student and the course must exist. The student cannot register twice in the same course. The course must not be full. |
| FR5 | Display a student's registered courses | The student must exist. A student with no registrations gets an empty list. |

## 3. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR1 | Invalid operations must fail with a clear error message and must not change the data. |
| NFR2 | The code must pass ESLint with no errors or warnings. |
| NFR3 | The core logic must be covered by automated Jest tests. |
| NFR4 | Data is kept in memory only (no database), because this is a learning project. |

## 4. Actors
- **Administrator**: the only user. Uses the command-line menu to perform FR1 to FR5.

## 5. Assumptions and limits
- Data is lost when the program exits.
- There is no login and no user roles.
- A student cannot unregister from a course in this version.

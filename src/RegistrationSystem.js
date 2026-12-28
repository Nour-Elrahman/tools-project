class RegistrationSystem {
  constructor() {
    this.students = new Map();
    this.courses = new Map();
    this.registrations = new Map();
  }

  addStudent(id, name) {
    if (!id || !name || !String(name).trim()) {
      throw new Error("Student id and name are required");
    }
    if (this.students.has(id)) {
      throw new Error(`Student ${id} already exists`);
    }
    const student = { id, name };
    this.students.set(id, student);
    this.registrations.set(id, new Set());
    return student;
  }

  addCourse(code, name, capacity = 30) {
    if (!code || !name || !String(name).trim()) {
      throw new Error("Course code and name are required");
    }
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new Error("Capacity must be a positive whole number");
    }
    if (this.courses.has(code)) {
      throw new Error(`Course ${code} already exists`);
    }
    const course = { code, name, capacity, enrolled: 0 };
    this.courses.set(code, course);
    return course;
  }

  getAvailableCourses() {
    return [...this.courses.values()].filter((c) => c.enrolled < c.capacity);
  }

  getAllStudents() {
    return [...this.students.values()];
  }

  registerStudent(studentId, courseCode) {
    if (!this.students.has(studentId)) {
      throw new Error(`Student ${studentId} not found`);
    }
    const course = this.courses.get(courseCode);
    if (!course) {
      throw new Error(`Course ${courseCode} not found`);
    }
    const registered = this.registrations.get(studentId);
    if (registered.has(courseCode)) {
      throw new Error(`Student ${studentId} is already registered in ${courseCode}`);
    }
    if (course.enrolled >= course.capacity) {
      throw new Error(`Course ${courseCode} is full`);
    }
    registered.add(courseCode);
    course.enrolled += 1;
  }

  unregisterStudent(studentId, courseCode) {
    if (!this.students.has(studentId)) {
      throw new Error(`Student ${studentId} not found`);
    }

    const course = this.courses.get(courseCode);
    if (!course) {
      throw new Error(`Course ${courseCode} not found`);
    }

    const registered = this.registrations.get(studentId);

    if (!registered.has(courseCode)) {
      throw new Error(`Student ${studentId} is not registered in ${courseCode}`);
    }

    registered.delete(courseCode);
    course.enrolled -= 1;
  }

  getStudentCourses(studentId) {
    if (!this.students.has(studentId)) {
      throw new Error(`Student ${studentId} not found`);
    }
    return [...this.registrations.get(studentId)].map((code) =>
      this.courses.get(code)
    );
  }
}

module.exports = RegistrationSystem;

const RegistrationSystem = require("../src/RegistrationSystem");

describe("RegistrationSystem", () => {
  let system;

  beforeEach(() => {
    system = new RegistrationSystem();
    system.addStudent("S1", "Ahmad");
    system.addCourse("CS101", "Intro to Programming", 2);
  });

  describe("addStudent", () => {
    test("adds a valid student", () => {
      const student = system.addStudent("S2", "Lina");
      expect(student).toEqual({ id: "S2", name: "Lina" });
    });

    test("rejects a duplicate student id", () => {
      expect(() => system.addStudent("S1", "Other")).toThrow("already exists");
    });

    test("rejects missing name", () => {
      expect(() => system.addStudent("S3", "")).toThrow("required");
    });
  });

  describe("addCourse", () => {
    test("adds a valid course", () => {
      const course = system.addCourse("CS102", "Data Structures", 10);
      expect(course.code).toBe("CS102");
      expect(course.enrolled).toBe(0);
    });

    test("rejects a duplicate course code", () => {
      expect(() => system.addCourse("CS101", "Again", 5)).toThrow("already exists");
    });

    test("rejects an invalid capacity", () => {
      expect(() => system.addCourse("CS103", "Bad", 0)).toThrow("Capacity");
    });
  });

  describe("getAvailableCourses", () => {
    test("lists courses that have free seats", () => {
      expect(system.getAvailableCourses()).toHaveLength(1);
    });

    test("hides a course once it is full", () => {
      system.addStudent("S2", "Lina");
      system.registerStudent("S1", "CS101");
      system.registerStudent("S2", "CS101");
      expect(system.getAvailableCourses()).toHaveLength(0);
    });
  });

  describe("getAllStudents", () => {
    test("returns all students with their ids and names", () => {
      system.addStudent("S2", "Lina");

      expect(system.getAllStudents()).toEqual([
        { id: "S1", name: "Ahmad" },
        { id: "S2", name: "Lina" },
      ]);
    });

    test("returns an empty list when there are no students", () => {
      system = new RegistrationSystem();

      expect(system.getAllStudents()).toEqual([]);
    });
  });

  describe("registerStudent", () => {
    test("registers a student successfully", () => {
      system.registerStudent("S1", "CS101");
      expect(system.getStudentCourses("S1")).toHaveLength(1);
      expect(system.courses.get("CS101").enrolled).toBe(1);
    });

    test("fails for an unknown student", () => {
      expect(() => system.registerStudent("S99", "CS101")).toThrow("not found");
    });

    test("fails for an unknown course", () => {
      expect(() => system.registerStudent("S1", "XX999")).toThrow("not found");
    });

    test("fails when already registered", () => {
      system.registerStudent("S1", "CS101");
      expect(() => system.registerStudent("S1", "CS101")).toThrow("already registered");
    });

    test("fails when the course is full", () => {
      system.addStudent("S2", "Lina");
      system.addStudent("S3", "Omar");
      system.registerStudent("S1", "CS101");
      system.registerStudent("S2", "CS101");
      expect(() => system.registerStudent("S3", "CS101")).toThrow("full");
    });
  });
  describe("unregisterStudent", () => {
    test("unregisters a student successfully", () => {
      system.registerStudent("S1", "CS101");

      system.unregisterStudent("S1", "CS101");

      expect(system.getStudentCourses("S1")).toHaveLength(0);
      expect(system.courses.get("CS101").enrolled).toBe(0);
    });

    test("fails for an unknown student", () => {
      expect(() => system.unregisterStudent("S99", "CS101")).toThrow("not found");
    });

    test("fails for an unknown course", () => {
      expect(() => system.unregisterStudent("S1", "XX999")).toThrow("not found");
    });

    test("fails when the student is not registered in the course", () => {
      expect(() => system.unregisterStudent("S1", "CS101")).toThrow("not registered");
    });
  });
  describe("getStudentCourses", () => {
    test("returns an empty list for a new student", () => {
      expect(system.getStudentCourses("S1")).toEqual([]);
    });

    test("fails for an unknown student", () => {
      expect(() => system.getStudentCourses("S99")).toThrow("not found");
    });
  });
});

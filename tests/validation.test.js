const RegistrationSystem = require("../src/RegistrationSystem");

describe("Input validation", () => {
  let system;

  beforeEach(() => {
    system = new RegistrationSystem();
  });

  test("addStudent rejects a name made only of spaces", () => {
    expect(() => system.addStudent("S3", "   ")).toThrow("required");
  });

  test("addCourse rejects missing course data", () => {
    expect(() => system.addCourse("", "")).toThrow("required");
  });
});

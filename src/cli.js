
const readline = require("readline");
const RegistrationSystem = require("./RegistrationSystem");

const system = new RegistrationSystem();
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const MENU = `
=== Student Course Registration System ===
1. Add a student
2. Add a course
3. Display available courses
4. Register a student in a course
5. Display a student's registered courses
6. Unregister a student from a course
0. Exit
`;

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function handle(choice) {
  switch (choice) {
    case "1": {
      const id = (await ask("Student id: ")).trim();
      const name = (await ask("Student name: ")).trim();
      const student = system.addStudent(id, name);
      console.log(`Added student ${student.name} (${student.id})`);
      break;
    }

    case "2": {
      const code = (await ask("Course code: ")).trim();
      const name = (await ask("Course name: ")).trim();
      const raw = (await ask("Capacity (default 30): ")).trim();
      const capacity = raw === "" ? 30 : Number(raw);
      const course = system.addCourse(code, name, capacity);
      console.log(`Added course ${course.code} - ${course.name}`);
      break;
    }

    case "3": {
      const courses = system.getAvailableCourses();
      if (courses.length === 0) {
        console.log("No available courses.");
      }
      courses.forEach((c) =>
        console.log(`${c.code} - ${c.name} (${c.enrolled}/${c.capacity})`)
      );
      break;
    }

    case "4": {
      const studentId = (await ask("Student id: ")).trim();
      const courseCode = (await ask("Course code: ")).trim();
      system.registerStudent(studentId, courseCode);
      console.log(`Registered ${studentId} in ${courseCode}`);
      break;
    }

    case "5": {
      const studentId = (await ask("Student id: ")).trim();
      const courses = system.getStudentCourses(studentId);
      if (courses.length === 0) {
        console.log("No registered courses.");
      }
      courses.forEach((c) => console.log(`${c.code} - ${c.name}`));
      break;
    }

    case "6": {
      const studentId = (await ask("Student id: ")).trim();
      const courseCode = (await ask("Course code: ")).trim();
      system.unregisterStudent(studentId, courseCode);
      console.log(`Unregistered ${studentId} from ${courseCode}`);
      break;
    }

    default:
      console.log("Invalid choice, try again.");
  }
}

async function main() {
  let running = true;
  while (running) {
    console.log(MENU);
    const choice = (await ask("Choose an option: ")).trim();
    if (choice === "0") {
      running = false;
      continue;
    }
    try {
      await handle(choice);
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }
  rl.close();
}

main();


const readline = require("readline");
const RegistrationSystem = require("./RegistrationSystem");

const COLORS = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
};

const system = new RegistrationSystem();
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const MENU = `
${COLORS.cyan}=== Student Course Registration System ===${COLORS.reset}
${COLORS.cyan}1.${COLORS.reset} Add a student
${COLORS.cyan}2.${COLORS.reset} Add a course
${COLORS.cyan}3.${COLORS.reset} Display available courses
${COLORS.cyan}4.${COLORS.reset} Register a student in a course
${COLORS.cyan}5.${COLORS.reset} Display a student's registered courses
${COLORS.cyan}0.${COLORS.reset} Exit
`;

function ask(question) {
  return new Promise((resolve) =>
    rl.question(`${COLORS.yellow}${question}${COLORS.reset}`, resolve)
  );
}

async function handle(choice) {
  switch (choice) {
    case "1": {
      const id = (await ask("Student id: ")).trim();
      const name = (await ask("Student name: ")).trim();
      const student = system.addStudent(id, name);
      console.log(
        `${COLORS.green}Added student ${student.name} (${student.id})${COLORS.reset}`
      );
      break;
    }

    case "2": {
      const code = (await ask("Course code: ")).trim();
      const name = (await ask("Course name: ")).trim();
      const raw = (await ask("Capacity (default 30): ")).trim();
      const capacity = raw === "" ? 30 : Number(raw);
      const course = system.addCourse(code, name, capacity);
      console.log(
        `${COLORS.green}Added course ${course.code} - ${course.name}${COLORS.reset}`
      );
      break;
    }

    case "3": {
      const courses = system.getAvailableCourses();
      if (courses.length === 0) {
        console.log(`${COLORS.yellow}No available courses.${COLORS.reset}`);
      }
      courses.forEach((c) =>
        console.log(
          `${COLORS.cyan}${c.code}${COLORS.reset} - ${c.name} (${c.enrolled}/${c.capacity})`
        )
      );
      break;
    }

    case "4": {
      const studentId = (await ask("Student id: ")).trim();
      const courseCode = (await ask("Course code: ")).trim();
      system.registerStudent(studentId, courseCode);
      console.log(
        `${COLORS.green}Registered ${studentId} in ${courseCode}${COLORS.reset}`
      );
      break;
    }

    case "5": {
      const studentId = (await ask("Student id: ")).trim();
      const courses = system.getStudentCourses(studentId);
      if (courses.length === 0) {
        console.log(`${COLORS.yellow}No registered courses.${COLORS.reset}`);
      }
      courses.forEach((c) =>
        console.log(`${COLORS.cyan}${c.code}${COLORS.reset} - ${c.name}`)
      );
      break;
    }
    case "6": {
      const students = system.getAllStudents();
      if (students.length === 0) {
        console.log("No students found.");
      }
      students.forEach((student) =>
        console.log(`${student.id} - ${student.name}`)
      );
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
      console.log(`${COLORS.red}Invalid choice, try again.${COLORS.reset}`);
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
      console.log(`${COLORS.red}Error: ${error.message}${COLORS.reset}`);
    }
  }
  rl.close();
}

main();

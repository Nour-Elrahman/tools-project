# Part 5: Testing and Code Quality

## Tools used
- **Jest**: JavaScript testing framework. Chosen because the project is written in JavaScript, it needs almost no configuration, and it has built-in coverage reports.
- **ESLint**: static code-quality tool. Chosen because it is the standard linter for JavaScript and catches errors and bad practices without running the code.

Commands: `npm test` (tests), `npm run lint` (code quality), `npx jest --coverage` (coverage report).

## Test cases (17 in total)

| Function | Successful scenarios | Unsuccessful scenarios |
|---|---|---|
| addStudent | adds a valid student | duplicate id, missing name, name with only spaces |
| addCourse | adds a valid course | duplicate code, invalid capacity, missing code and name |
| getAvailableCourses | lists courses with free seats, hides a full course | none |
| registerStudent | registers a student successfully | unknown student, unknown course, already registered, course full |
| getStudentCourses | returns an empty list for a new student | unknown student |

Test files: `tests/RegistrationSystem.test.js` (15 tests) and `tests/validation.test.js` (2 tests).

## Results

**Before the fix** (`docs/bug-found-before-fix.txt`): 16 passed, 1 failed, 17 total.
Coverage from the first run was 97.43% statements, 92.59% branches, 100% functions, 97.36% lines, with line 23 uncovered.

**After the fix** (`docs/test-results.txt`): 17 passed, 0 failed, 17 total.
Coverage is 100% statements, 100% branches, 100% functions, 100% lines.

**Code quality** (`docs/lint-results.txt`): ESLint reported no errors or warnings.

## Problems found and how they were solved

1. **Spaces-only names were accepted.** `addStudent("S3", "   ")` did not throw an error, because a string of spaces counts as non-empty in JavaScript. The test "addStudent rejects a name made only of spaces" failed and exposed the bug. The fix was to also check `String(name).trim()` in `addStudent` and `addCourse`. After the fix the test passes.
2. **Untested validation branch.** The coverage report showed that line 23 (the missing course code and name check in `addCourse`) was never executed by any test. The test "addCourse rejects missing course data" was added, which brought coverage to 100%.

## Evidence files
- `docs/bug-found-before-fix.txt`
- `docs/test-results.txt`
- `docs/lint-results.txt`
- Git history: the failing test was committed before the fix, on branch `fix/input-validation` (merged through a pull request).

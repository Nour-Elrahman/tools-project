# Project Report: Student Course Registration System

## 1. Overview
A command-line Student Course Registration System written in JavaScript (Node.js). It was built to practice modern software development tools: version control, testing, code-quality analysis, modeling, and collaboration through branches and pull requests.

Repository: https://github.com/Nour-Elrahman/tools-project

## 2. Requirements and modeling (Part 3)
- Requirements document: `docs/requirements.md` (5 functional and 4 non-functional requirements)
- Class diagram: `docs/class-diagram.png` (source: `docs/class-diagram.puml`)
- Use case diagram: `docs/use-case-diagram.png` (source: `docs/use-case-diagram.puml`)

## 3. Implementation (Part 4)
| File | Purpose |
|---|---|
| `src/RegistrationSystem.js` | Core logic: students, courses, registration rules |
| `src/cli.js` | Command-line menu for the five required operations |
| `tests/` | Jest test files |
| `docs/` | Requirements, diagrams, test evidence, reports |

### Version control workflow
Every change was made on its own branch and merged into `main` through a GitHub pull request:

| Branch | Purpose |
|---|---|
| `feature/core-logic` | Core registration logic |
| `feature/tests` | Jest test suite |
| `chore/ignore-coverage` | Stop tracking generated coverage files |
| `fix/input-validation` | Bug found by testing (spaces-only names) and its fix |
| `docs/part5-summary` | Part 5 written summary |
| `feature/cli` | Command-line interface |
| `docs/requirements-uml` | Requirements and UML diagrams |
| `docs/final-report` | This report and the demo script |

## 4. Testing and code quality (Part 5)
- 17 Jest tests, all passing, covering successful and unsuccessful scenarios.
- Coverage: 100% statements, branches, functions, and lines.
- ESLint: no errors or warnings.
- A bug was found by a test (names made only of spaces were accepted). The failing test was committed first, then the fix, so the history shows both.
- Details: `docs/part5-summary.md`

## 5. Tools used and why
| Tool | Why it was selected |
|---|---|
| Git | Tracks the full development history and makes branching safe |
| GitHub | Hosts the shared repository and provides pull requests |
| Node.js | Runs the JavaScript application |
| Jest | Test framework with almost no setup and built-in coverage |
| ESLint | Finds errors and style problems without running the code |
| PlantUML | Creates UML diagrams from plain text that can be stored in Git |

## 6. Member contributions
| Member | Contribution |
|---|---|
| Nour | Requirements and UML, core logic, command-line interface, Jest tests, ESLint setup, bug fix, repository and pull requests, this report |

The commit history (`git log`) and the pull request list on GitHub are the evidence for this table.

## 7. Lessons learned
- Writing tests against the rules found a real validation bug that manual use would likely have missed.
- Coverage reports show exactly which code no test has run.
- Working through branches and pull requests keeps `main` stable and the history readable.

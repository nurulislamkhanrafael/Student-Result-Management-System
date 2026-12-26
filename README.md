# Student Result Management System

A modern, responsive **Student Result Management System** built using **Google Antigravity** with pure HTML, CSS, and vanilla JavaScript. It manages student records, courses, marks entry, automated GPA/CGPA computation, merit lists, and printable academic transcripts completely offline using browser `localStorage` — with zero backend, frameworks, or external libraries required.

## Key Features

- **Role-Based Authentication (`index.html`)** — Dedicated login flows for **Admin**, **Teacher**, and **Student** accounts with one-click quick-fill demo credentials.
- **Academic Dashboard (`dashboard.html`)** — Displays KPI stat cards (total students, active courses, pass rate, average GPA), quick actions, an HTML5 `<canvas>` grade distribution bar chart, top performers table, department overview, and a **Reset Demo Data** button.
- **Student Directory (`students.html`)** — Full CRUD (add, edit, delete with confirmation dialog), live search by name/ID/email, and filtering by department and semester.
- **Course Catalog (`courses.html`)** — Manage course codes, titles, credit hours, departments, semesters, and assigned teachers with total credit summary.
- **Marks Entry (`marks.html`)** — Select course and semester, enter **Attendance (0–10)**, **Assignment (0–10)**, **Midterm (0–30)**, and **Final (0–50)** marks with live total, letter grade, and grade point calculation plus strict min/max validation.
- **Results & Merit List (`results.html`)** — Calculates semester GPA and cumulative CGPA, displays pass/fail status, ranks students on a merit list, and opens printable academic marksheets.
- **Student Portal (`student-portal.html`)** — Restricted view where logged-in students can inspect only their own results, filter by semester, and print their official marksheet.
- **Centralized Grading Configuration (`js/config.js`)** — Single source of truth for the grading scale, mark limits, and weighted GPA/CGPA formulas.
- **Modern UX & Accessibility** — Blue/indigo academic theme with CSS variables, persisted light/dark mode toggle, color-coded grade badges, modal forms, toast notifications, responsive mobile sidebar, and print-friendly `@media print` transcript styles.

## Tech Stack

- **HTML5** — Semantic multi-page layout and HTML5 `<canvas>` chart rendering
- **CSS3** — Custom properties (CSS variables), Flexbox/Grid, responsive breakpoints, dark mode (`[data-theme="dark"]`), and `@media print` styles
- **Vanilla JavaScript (ES5/ES6 compatible, plain `<script>` tags)** — Modular global namespace (`window.SRMS`), no ES modules so pages run directly via `file://`
- **Web Storage API (`localStorage`)** — Client-side persistence for students, courses, marks, sessions, and theme preference

## Screenshots

### 1. Login Page
![Login Page](screenshots/1.png)

### 2. Academic Dashboard & Grade Distribution Chart
![Academic Dashboard](screenshots/2.png)

### 3. Student Directory
![Student Directory](screenshots/3.png)

### 4. Course Catalog
![Course Catalog](screenshots/4.png)

### 5. Marks Entry (Live Calculation & Validation)
![Marks Entry](screenshots/5.png)

### 6. Results & Merit List
![Results and Merit List](screenshots/6.png)

## Demo Accounts

| Role | Username / Student ID | Password | Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Dashboard, Students, Courses, Marks Entry, Results |
| **Teacher** | `teacher1` | `teacher123` | Dashboard, Courses, Marks Entry, Results |
| **Student** | `CSE-2024-001` | `student123` | Student Portal (own results & printable marksheet only) |

> Newly added students automatically receive a login account with their Student ID and default password `student123`.

## Grading Scale (`js/config.js`)

| Total Marks | Letter Grade | Grade Point |
| :--- | :---: | :---: |
| 80 – 100 | `A+` | `4.00` |
| 75 – 79 | `A` | `3.75` |
| 70 – 74 | `A-` | `3.50` |
| 65 – 69 | `B+` | `3.25` |
| 60 – 64 | `B` | `3.00` |
| 55 – 59 | `B-` | `2.75` |
| 50 – 54 | `C+` | `2.50` |
| 45 – 49 | `C` | `2.25` |
| 40 – 44 | `D` | `2.00` |
| Below 40 | `F` | `0.00` |

**Formula:** `GPA = sum(grade point × credit) / total credits`

## Folder Structure

```text
Student Result Management System/
├── index.html            # Login page
├── dashboard.html        # Analytics dashboard & Canvas chart
├── students.html         # Student CRUD & filters
├── courses.html          # Course CRUD & teacher assignment
├── marks.html            # Marks entry with live validation
├── results.html          # Semester GPA, CGPA & merit list
├── student-portal.html   # Student-only view & printable marksheet
├── css/
│   └── style.css         # Design system, dark mode, responsive & print styles
├── js/
│   ├── config.js         # Central grading scale & GPA math config
│   ├── storage.js        # localStorage CRUD, auth & sample dataset
│   ├── ui.js             # Shared layout, icons, modals, toasts & marksheet renderer
│   ├── login.js          # Login page logic
│   ├── dashboard.js      # Dashboard stats & Canvas grade distribution chart
│   ├── students.js       # Students page logic
│   ├── courses.js        # Courses page logic
│   ├── marks.js          # Marks entry logic
│   ├── results.js        # Results & merit list logic
│   └── student-portal.js # Student portal logic
├── screenshots/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   ├── 4.png
│   ├── 5.png
│   └── 6.png
└── README.md
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/nurulislamkhanrafael/Student-Result-Management-System.git
   cd Student-Result-Management-System
   ```
2. Open `index.html` directly in any modern web browser (no build step or server required).
3. Click any **Quick Demo Account** card and select **Sign In to Portal**.

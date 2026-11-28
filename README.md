# SMARTFC — Teacher Web Platform (Frontend)

> Angular web application for the **SMARTFC** educational platform. It lets teachers publish and manage digital educational resources (REA) and interactive activities, monitor student progress, answer student questions, and translate content into Runa Shimi (Quechua). Administrators manage schools, users, competencies, and the translation dictionary. Visitors can browse the repository without an account.

## 🚀 Live application

The platform is currently deployed and running at:

**<http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/login>**

Open that URL to reach the login page. The application uses hash-based routing (`/#/...`), which is why every route contains a `#` after `FC/`. For example:

| Page | Live URL |
| --- | --- |
| Login | <http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/login> |
| Teacher registration | <http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/registroProfesor> |
| Teacher dashboard | <http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/inicioProfesores> |
| Admin dashboard | <http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/inicioAdmin> |
| Public (visitor) search | <http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/busquedaVisitante> |

> **Note:** Teacher and admin dashboards require a valid session. If the session is missing or expired, the application automatically redirects to the login page.

---

## 📖 How it works

### 1. Three ways to enter

The login screen offers three entry points plus registration:

- **Teacher (Ingresar):** enter an email/username and password. On success the app stores the teacher session in `localStorage` and navigates to the teacher dashboard.
- **Administrator (Administrador):** uses the same form, but authenticates against the administrator endpoint and navigates to the admin dashboard.
- **Visitor (Visitante):** no credentials needed; goes directly to the public search page.
- **Register (Registrarse):** creates a new teacher account together with their first active subject.

The login page also checks the backend health endpoint (`GET /prueba`) and shows a small status indicator, and offers a download link for the companion Android app (`SmartFC-App.apk`).

### 2. Session and security

- Sessions are kept in the browser's `localStorage`.
  - Teacher keys: `ID_DOCENTE`, `NOMBRE_DOCENTE`, `APELLIDO_DOCENTE`, `NOMBRE_USUARIO`, `ID_COLEGIO`, `ACCESS_TOKEN`, `EXPIRES_IN`.
  - Admin keys: `ID_ADMIN`, `NOMBRE_USUARIO`, `ACCESS_TOKEN`, `EXPIRES_IN`.
- An HTTP interceptor (`JwtInterceptor`) automatically adds `Authorization: Bearer <ACCESS_TOKEN>` to every API request except login and registration.
- Route guards protect private pages:
  - `DocenteGuard` requires `ID_DOCENTE` **and** `ACCESS_TOKEN`.
  - `AdminGuard` requires `ID_ADMIN` **and** `ACCESS_TOKEN`.
  - Unauthorized navigation is redirected to `/login`.
- Logging out clears the stored session keys.

### 3. Client–server flow

```text
Browser (this Angular app)
   │  HTTP (HttpClient + JWT)
   ▼
REST API  http://45.231.184.246:3000
   │  stores data in MongoDB and the file repository
   ▼
Resources: REA files, activities, schools, users, competencies, events, doubts
```

- The API base URL is centralized in `src/app/services/api-config.ts` (`getApiUrl()`), so all services share the same server.
- The translator endpoints use the relative path `/traductor`; in development, `proxy.conf.json` forwards them to the same API server to avoid CORS issues.
- Searching and filtering happen in the browser through custom Angular pipes (`filter-content`, `filter-actividad`, `filter-competencia`, `filter-duda`, `filter-docente-admin`, etc.), which makes filters instant without extra requests.
- Charts are rendered locally with Chart.js / `ng2-charts` from event data returned by the API.

---

## ✨ Main features

### 👩‍🏫 Teacher module

| Feature | Route / component | What it does |
| --- | --- | --- |
| Dashboard | `inicioProfesores` | Entry point with navigation to all teacher tools: content, activities, search, metrics, doubts, translator, profile. |
| Profile / account settings | `InformacionProfesor`, `AdministrarProfesor` | View personal data; update personal information and login credentials (username, email, password). |
| Manage active subjects | `AdministrarProfesor` | Create an active subject from a base subject, grade and name; list and delete the teacher's own subjects. |
| Upload educational content (REA) | `subirContenido` | Fill in name, description, subject, grade and content type, attach file(s), upload them to the repository and save metadata in MongoDB. |
| Delete content | `borrarContenido` | Filter the teacher's own resources and delete them after confirmation, keeping usage counters in sync. |
| Create activities | `crearActividad` | Build an activity with title, description, subject, grade, active subject, competency and linked REA content; add three quiz questions, an evaluation section, a workshop and optional feedback. |
| Edit activities | `modificarActividad` | Update all activity fields and sections. |
| Delete activities | `borrarActividad` | Remove activities and update the usage counters of linked content/workshops. |
| Search repository | `busqueda` | Filter activities and REA contents by subject, grade, teacher, competency keyword, competency and content type; open details or files. |
| Metrics and progress | `metricas` | Aggregate student events, ignore hidden records, and show group/individual completion of start, content, quiz, workshop and evaluation stages with doughnut/bar charts and progress circles. Grades use a 0–6 scale. Can reset a student's activity progress. |
| Ratings and comments | `calificacion`, `comentarios` | Show a 5-star rating and the latest/all comments for a resource (loaded from `/loadCalificaciones` and `/loadComentarios`). |
| Student doubts (Q&A) | `dudas` | List student questions by status (unanswered / answered / hidden), filter by subject and grade, write answers, change status and open the related activity or content. |
| Runa Shimi translator | `traductor` | Translate Spanish ↔ Runa Shimi (`es_kch` / `kch_es`), browse and search the dictionary, filter by letter, paginate results, copy translations, and read cultural information cards. |

### 🛠️ Administrator module

| Feature | Route / component | What it does |
| --- | --- | --- |
| Dashboard | `inicioAdmin` | Admin entry point with navigation to management pages. |
| School management | `gestionarColegioAdmin` | Create and update schools (NIT, name, city, address, phone, type, calendar, rector); create/delete subjects and grades, assign images by subject area, and view teachers' active subjects. |
| Competency management | `gestionarCompetenciasAdmin` | Create/delete competencies (name, school, subject area, initial and final grade) and subject areas; filter by keyword, area, school and grade. |
| User management | `gestionarUsuariosAdmin` | Search, edit and delete teachers and students; filter by name/user/email, school, grade and course (A–D). Deleting a teacher also removes their active subjects. |
| Dictionary management | `traductor-admin` | Download an Excel template, import dictionary entries from the `Español`, `Runa Shimi` and `Tipo de palabra` columns, preview before importing, delete entries and browse the dictionary with pagination. |

### 👤 Visitor module

| Feature | Route / component | What it does |
| --- | --- | --- |
| Public search | `busquedaVisitante` | Without logging in, filter and browse public activities and educational resources by subject, grade, teacher, competency and content type. |

### 📱 Companion mobile app

The login page offers an Android APK (`src/assets/SmartFC-App.apk`) that complements the web platform for students.

---

## 🧩 Project structure

```text
src/
├── app/
│   ├── components/          # UI components (Admin/, Visitante/, teacher components, login...)
│   ├── guards/              # auth.guard.ts — DocenteGuard and AdminGuard
│   ├── models/              # TypeScript interfaces (docente, actividad, contenidoREA, metrica...)
│   ├── pipes/               # Client-side filtering pipes
│   ├── services/            # API services, api-config.ts, jwt-interceptor.ts
│   ├── app.component.*      # Root component
│   ├── app.module.ts        # Angular module and dependency configuration
│   └── app.routes.ts        # Route definitions
├── assets/                  # Images, CSS, JS, Bootstrap/jQuery vendor files, Android APK
├── environments/            # Development and production environment flags
└── index.html, main.ts, styles.css
```

### Available routes

| Route | Access |
| --- | --- |
| `/login` | Public |
| `/registroProfesor` | Public |
| `/busquedaVisitante` | Public |
| `/inicioProfesores`, `/InformacionProfesor`, `/AdministrarProfesor` | Teacher |
| `/subirContenido`, `/borrarContenido` | Teacher |
| `/crearActividad`, `/modificarActividad`, `/borrarActividad` | Teacher |
| `/busqueda`, `/dudas`, `/metricas`, `/traductor` | Teacher |
| `/inicioAdmin`, `/gestionarCompetenciasAdmin`, `/gestionarUsuariosAdmin`, `/gestionarColegioAdmin`, `/traductor-admin` | Administrator |

Empty and unknown routes redirect to `/login`.

---

## 💻 Technology stack

- **Framework:** Angular 8.2.14 / Angular CLI 8.3.23, TypeScript 3.5.3
- **UI:** Angular Material 8.2.3 (stepper, form fields, buttons, icons, progress bar), Bootstrap and jQuery, Font Awesome
- **Charts:** `ng2-charts` + Chart.js 2.9.3, `chartjs-plugin-datalabels`, `ng-circle-progress`
- **Data:** RxJS 6, `HttpClient`, JWT authentication, `xlsx` for dictionary import
- **Backend:** Node/Express REST API with MongoDB and a file repository (separate project)

---

## ⚙️ Running locally

### Prerequisites

- Node.js and npm compatible with Angular 8
- Angular CLI (optional; `npm start` uses the local CLI)
- Access to the SMARTFC backend API

### Install and run

```bash
npm install
npm start
```

The development server runs at <http://localhost:4200/>. The login page is at <http://localhost:4200/#/login>. `proxy.conf.json` forwards `/traductor` requests to the API server during development.

### Other commands

```bash
npm run build              # Development build (output: dist/FC)
npm run build -- --prod    # Optimized production build
npm test                   # Unit tests with Karma/Jasmine
npm run e2e                # End-to-end tests with Protractor
npm run lint               # TSLint code checks
```

### Configuration

- **API URL:** change `DEFAULT_API_URL` in `src/app/services/api-config.ts`.
- **Development proxy:** change the target in `proxy.conf.json`.
- **Build output / port:** see `angular.json` (`outputPath: dist/FC`, dev port `4200`).
- The production build replaces `src/environments/environment.ts` with `environment.prod.ts`.

---

## 🔄 Typical user journey

1. Open the live app or the local dev server → `/login`.
2. A teacher registers or signs in; an administrator signs in; a visitor skips login.
3. The teacher creates an active subject, uploads REA files, and builds activities linked to those resources.
4. Students interact with the activities through the student app; their events, ratings and comments are stored by the API.
5. The teacher checks metrics, answers doubts, and searches the repository to reuse resources.
6. Administrators keep schools, subjects, grades, users, competencies and the translation dictionary up to date.
7. Content can be translated into Runa Shimi from the teacher translator page.

---

## 📄 License / notes

This repository contains the frontend only. It must be served together with the SMARTFC backend API; otherwise login, data loading and file uploads will not work. Use the deployed instance at <http://smartfc.unicauca.edu.co:3000/plataforma/FC/#/login> for a working demonstration.

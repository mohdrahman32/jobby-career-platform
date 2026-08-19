# Jobby — Career Intelligence Platform

A modern, responsive job discovery platform built with React. Jobby allows users to explore job opportunities, filter roles by employment type and salary range, view detailed job information, and discover similar opportunities through a polished, high-tech interface.

## ✨ Features

- 🔐 Secure user authentication
- 🏠 Modern career-focused home page
- 🔎 Job search functionality
- 🎯 Employment type filtering
- 💰 Salary range filtering
- 👤 User profile information
- 💼 Job opportunity cards
- 📄 Detailed job information
- 🛠️ Skills and company information
- 🔗 Company website navigation
- 🔄 Similar job recommendations
- ⚠️ API failure and retry states
- 🚫 No-jobs state
- 🧭 Custom 404 page
- 📱 Responsive design
- ✨ High-tech UI with animations and visual effects
- 🎨 Custom styled scrollbar
- 🌙 Premium dark interface

## 🛠️ Tech Stack

- React
- React Router DOM
- JavaScript
- CSS3
- React Icons
- React Loader Spinner
- JS Cookie
- REST APIs

## 📂 Project Structure

```text
jobby-app-components/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── FailureView/
│   │   ├── Filters/
│   │   ├── Header/
│   │   ├── Home/
│   │   ├── JobItem/
│   │   ├── JobItemDetails/
│   │   ├── Jobs/
│   │   ├── Loader/
│   │   ├── Login/
│   │   ├── NoJobsView/
│   │   ├── NotFound/
│   │   ├── Profile/
│   │   └── SimilarJobItem/
│   │
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd jobby-app-components
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

The application will run at:

```text
http://localhost:3000
```

## 🔐 Authentication

Jobby uses JWT-based authentication.

After successful login, the JWT token is stored in a browser cookie and protected routes become accessible.

Protected routes include:

```text
/
 /jobs
 /jobs/:id
```

Unauthenticated users are redirected to:

```text
/login
```

## 🔎 Job Discovery

Users can search for jobs using the search interface and refine results using:

### Employment Type

* Full Time
* Part Time
* Freelance
* Internship

### Salary Range

* 10 LPA and above
* 20 LPA and above
* 30 LPA and above
* 40 LPA and above

## 🎨 UI / UX

The interface was designed with a premium dark-mode visual system focused on:

* Glassmorphism
* Gradient lighting
* Subtle glow effects
* Responsive layouts
* Micro-interactions
* Hover animations
* Visual hierarchy
* Consistent spacing
* Modern typography
* Custom scroll behavior

The goal was to transform a conventional job portal interface into a more distinctive and portfolio-ready product experience.

## 📱 Responsive Design

The application is optimized for:

* Desktop
* Laptop
* Tablet
* Mobile

Components dynamically adapt their layout and spacing based on screen size.

## 🌐 API

The application communicates with the Jobby API endpoints provided for the project.

Authentication:

```text
POST /login
```

Profile:

```text
GET /profile
```

Jobs:

```text
GET /jobs
```

Job details:

```text
GET /jobs/:id
```

## 📸 Screenshots

### Login

![Jobby Login](./screenshots/01-login.png)

### Home

![Jobby Home](./screenshots/02-home.png)

### Jobs

![Jobby Jobs](./screenshots/03-jobs.png)

### Job Details

![Jobby Job Details](./screenshots/04-job-details.png)

### Mobile Responsive

![Jobby Mobile](./screenshots/05-mobile.png)

## 🧠 What I Learned

Through this project, I strengthened my understanding of:

* React component architecture
* React Router
* Protected routes
* REST API integration
* Authentication using JWT
* State management
* Dynamic filtering
* Responsive CSS
* Component-based UI development
* Error and loading state handling
* Creating polished user interfaces

## 🔮 Future Improvements

Possible future enhancements include:

* Advanced job recommendations
* Saved jobs
* User profile customization
* Application tracking
* Advanced search
* Job alerts
* Recruiter functionality

## 👨‍💻 Author

**Abdul Rahman**

Built with React and a focus on modern UI/UX.

---

⭐ If you found this project interesting, consider giving the repository a star.
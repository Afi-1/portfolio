/*
  Your portfolio content lives here. Edit this file to add, remove or reorder projects.

  Fields for each project:
    title     - project name
    summary   - one or two sentences
    category  - "fullstack" | "frontend" | "backend" | "java"  (drives the filter buttons)
    tags      - list of technologies
    repo      - public GitHub URL, or "" if the repo is private
    live      - live demo URL, or ""
    featured  - true shows it in the large layout at the top
    note      - optional small label, e.g. "Team project"
*/

window.SITE = {
  name: "Wendy Afi Adeti",
  role: "Computer Science student & full-stack developer",
  location: "Accra, Ghana",
  github: "Afi-1",
  // Leave email or linkedin as "" to hide that contact button.
  email: "adetiwendy07@gmail.com",
  linkedin: "https://www.linkedin.com/in/wendy-adeti-bab1b235b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

window.PROJECTS = [
  {
    title: "HealthHub",
    summary:
      "An installable web app for tracking overall wellness: water, sleep, exercise, weight, mood, a symptom journal, nutrition with USDA food search, goals, insight charts and an admin panel.",
    category: "fullstack",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "TanStack Query", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "JWT", "PWA"],
    repo: "https://github.com/Afi-1/Health-hub-base",
    live: "https://health-hub-base.vercel.app/",
    featured: true,
  },
  {
    title: "Women for Women Medical Associates Website",
    summary:
      "A website built for a real client as part of the DCIT 208 client project. I worked as an implementer and the team's DevOps / release lead, handling CI, deployment and releases.",
    category: "frontend",
    tags: ["React", "CI/CD", "GitHub Actions", "Team project"],
    repo: "",
    live: "https://wfwma-frontend.onrender.com/",
    featured: true,
    note: "Client project · private repo",
  },
  {
    title: "Student Record API",
    summary:
      "A RESTful API that lets institutions manage student records with full CRUD operations, tested with a shared Postman collection. Built as a group project for the BeTechified Programme.",
    category: "backend",
    tags: ["Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "Postman"],
    repo: "https://github.com/Afi-1/Student-Record-API",
    live: "",
    featured: true,
    note: "Group project",
  },
  {
    title: "Flashcard Shuffle App",
    summary:
      "A React study app with flashcards grouped by category. Shuffle the deck, flip cards and mark the ones you have mastered.",
    category: "frontend",
    tags: ["React", "React Router", "Vite", "JavaScript"],
    repo: "https://github.com/Afi-1/shuffle-app-js",
    live: "https://shuffle-app-js-production.up.railway.app/",
  },
  {
    title: "Motivational Website",
    summary:
      "A clean, responsive page built with only HTML and CSS, focused on layout, typography and colour.",
    category: "frontend",
    tags: ["HTML", "CSS", "Responsive design"],
    repo: "https://github.com/Afi-1/Motivational_website",
    live: "",
  },
  {
    title: "HTML Portfolio",
    summary:
      "A static site built to practise semantic HTML, clean layout and responsive design.",
    category: "frontend",
    tags: ["HTML", "CSS"],
    repo: "https://github.com/Afi-1/html-portfolio",
    live: "",
  },
  {
    title: "Capstone HTML Project",
    summary: "A page showing core webpage structure and layout.",
    category: "frontend",
    tags: ["HTML"],
    repo: "https://github.com/Afi-1/Capstone_html_project",
    live: "",
  },
  {
    title: "Multiweb Design Assignment",
    summary: "My first assignment for the multimedia and web design class.",
    category: "frontend",
    tags: ["HTML", "CSS"],
    repo: "https://github.com/Afi-1/Multiweb-1",
    live: "",
  },
  {
    title: "Grade Evaluator (OOP Assignment 1)",
    summary:
      "A Java program where one high-level method coordinates helper methods to validate a score, work out the letter grade and print a performance message.",
    category: "java",
    tags: ["Java", "OOP"],
    repo: "https://github.com/Afi-1/OOP_Assignment1",
    live: "",
  },
  {
    title: "Method Overloading (OOP Assignment 2)",
    summary:
      "A Java program showing method overloading: one method name handling different numbers of inputs.",
    category: "java",
    tags: ["Java", "OOP"],
    repo: "https://github.com/Afi-1/OOP_Assignment2",
    live: "",
  },
];

window.SKILLS = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Vite"] },
  { group: "Backend", items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "JWT auth"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "SQLAlchemy", "Mongoose", "SQL Server"] },
  { group: "Tools", items: ["Git & GitHub", "Docker", "GitHub Actions", "Postman", "Java"] },
];

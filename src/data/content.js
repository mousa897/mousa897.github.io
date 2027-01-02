// All the text on the site that is likely to change lives in this file.
import jobBoardShot from "../assets/jobboard.webp";
import gamocracyShot from "../assets/gamocracy.webp";
import natoursShot from "../assets/natours.webp";

export const links = {
  email: "mousaalihamadna@gmail.com",
  github: "https://github.com/mousa897",
  linkedin: "https://www.linkedin.com/in/mousa-hayder-yousef-ali-9933b42ab",
  cv: "/Mousa_Hayder_Ali_CV.pdf",
};

export const projects = [
  {
    title: "Job Board",
    text: "Employers post and manage jobs. Job seekers search, apply with a CV and follow their applications.",
    detail:
      "Every protected route checks who you are, so each side only reaches its own dashboard.",
    stack: "React, Node.js, Express, MongoDB",
    demo: "https://job-board-cyan.vercel.app/",
    code: "https://github.com/mousa897/job-board",
    note: "free server, give it 30 seconds to wake up",
    image: jobBoardShot,
    alt: "Job Board home page with a search bar and three job listings",
    tilt: "-rotate-[2.5deg]",
    tape: "left-[40%] -rotate-[5deg]",
  },
  {
    title: "Gamocracy",
    text: "Keep track of your games, discover new ones and get five ideas for what to play.",
    detail: "Playing with friends? Everyone joins with a code, votes live, and the top game wins.",
    stack: "React, TypeScript, Node.js, Express, Socket.IO, MongoDB",
    demo: "https://gamocracy.onrender.com/",
    codeNote: "Private code, happy to walk you through it",
    image: gamocracyShot,
    alt: "Gamocracy Discover page with the game of the day and popular games",
    tilt: "rotate-2",
    tape: "left-[45%] rotate-[5deg]",
  },
  {
    title: "Natours",
    text: "People create an account, browse tours and pay by card. Built as a course project.",
    detail:
      "Stripe webhooks confirm each booking after payment, so nobody has to do it by hand.",
    stack: "Node.js, Express, MongoDB, Stripe",
    demo: "https://natours-osq8.onrender.com/",
    code: "https://github.com/mousa897/natours",
    note: "free server, give it 30 seconds to wake up",
    image: natoursShot,
    alt: "Natours page showing three tour cards with prices",
    tilt: "-rotate-2",
    tape: "left-[41%] -rotate-[4deg]",
  },
];

// "line" is the hand-drawn SVG path that leads to the next stop.
export const experience = [
  {
    date: "July 2025",
    title: "Software Engineering degree",
    place: "Üsküdar University, Istanbul",
    line: "M0 6 C26 1 52 10 84 6 S150 2 200 6",
  },
  {
    date: "Aug 2026",
    title: "Customer Service Officer",
    place: "Aramex Jordan, until October",
    text: "Solved shipment and delivery problems in Arabic and English.",
    line: "M0 6 C34 11 66 2 104 5 S166 10 200 6",
  },
  {
    date: "Nov 2026",
    title: "Full-Stack Developer Intern",
    place: "Orange Innovation Hub, until December",
    text: "Built the backend of a team web app: data models, REST APIs, login, access control and tests.",
    line: "M4 6 C40 1 78 11 116 6 S172 3 196 6",
    dotted: true,
  },
];

export const skills = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Mongoose",
  "REST APIs",
  "Socket.IO",
  "JWT",
  "Stripe",
  "Git",
  "Postman",
  "Vitest",
  "Supabase",
  "Vercel",
  "Render",
];

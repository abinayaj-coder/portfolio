export const profile = {
  name: "Abinaya J",
  role: "React and MongoDB full-stack developer",
  intro: "I build responsive web apps and the APIs behind them. 3+ years of professional experience, based in Chennai and ready to join immediately.",
  email: "abinayaj142001@gmail.com",
  phone: "+91 7010418649",
};

export const skills = {
  "Front end": "React, Next.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Ionic",
  "Back end and data": "Node.js, Express.js, MongoDB (Mongoose), MySQL, PHP, Laravel",
  "Tools and cloud": "Git, REST APIs, Postman, Vite, Cloudinary, Multer, Stripe, PayPal",
  "Strengths": "Server-side rendering, SEO, authentication, responsive UI",
};

export const projects = [
  { name: "MOCC/MCOC web application", url: "https://mocc-mcoc-web.yencode.in", text: "Reusable React front end with Node.js and Express APIs for application state and complex data workflows." },
  { name: "Safety Training Academy portal", url: "https://safetytrainingacademy.edu.au", text: "Enrolment route handlers, QR code workflows and automated PDF certificates for student courses." },
  { name: "SafeTicks platform", url: "https://safeticks.com", text: "Back-end services and database schemas for tracking workflows and user logs, with a responsive front end." },
  { name: "Learning management system", url: "https://lms-orpin-gamma.vercel.app", text: "Assessment portal with role-based login, admin controls and drag-and-drop course documents." },
  { name: "Denta Cloud", url: "https://denta-cloud-psi.vercel.app", text: "Dental practice management interface with analytics dashboards, patient records and appointments." },
];

export const experience = [
  { role: "Front-end / full-stack developer", place: "Zerosoft Technologies", when: "Oct 2022 to Oct 2025", points: [
    "Built and deployed interfaces in React and Next.js.",
    "Developed REST APIs with Node.js, Express, MongoDB and MySQL.",
    "Integrated Stripe and PayPal checkout with tokenized authentication.",
    "Improved search visibility using Next.js server-side rendering.",
  ]},
  { role: "Automation testing intern", place: "Ekalaiv Tech Private Limited", when: "3 months", points: [
    "Wrote functional UI tests with Python and Selenium WebDriver.",
  ]},
];

// Put photo.jpg in client/public, then set photo: "/photo.jpg"
export const extras = { photo: "", github: "", linkedin: "" };

export const about = "I enjoy taking a feature from the database to the screen: modelling the data, writing the API and building an interface that works well on phones and desktops. I have worked on training, learning management and dental practice products, including payments, certificates and role-based access.";

export const stats = [["3+", "Years experience"], ["5", "Featured projects"], ["0", "Days notice needed"]];

export const services = [
  ["Web app development", "React and Next.js interfaces with reusable components and responsive layouts."],
  ["APIs and databases", "Node.js and Express REST APIs with MongoDB or MySQL."],
  ["Payments and login", "Stripe and PayPal checkout, authentication and role-based access."],
  ["SEO and performance", "Server-side rendering, clean metadata and faster pages."],
];
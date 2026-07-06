// Replace `image`, `github`, and `demo` with real links as projects go live.

import techJobImage from "../asset/images/tech.png";
import netflixImage from "../asset/images/netflix-clone.png";
import blogAPIImage from "../asset/images/blog-api.jpg";
import portFolio from "../asset/images/personal-portfolio.png";
export const projects = [
  {
    id: "project-one",
    title: "Tech-Job-Board",
    description:
      "A fast and responsive tech job board web app built with React and Vite, designed to display and manage job listings with a clean UI.",
    stack: ["React 18 + Vite",
            "React Router v6",
            "Custom CSS (dark theme, responsive)"],
    image: techJobImage,
    github: "https://github.com/raheelazaman/Tech-Job-Board.git",
    demo: "https://tech-job-board-sage.vercel.app/",
    featured: true,
  },
  {
    id: "project-two",
    title: "Netflix Clone",
    description:
      "Netflix landing page clone created with HTML, CSS, and JavaScript, demonstrating responsive design, DOM manipulation and front-end development skills",
    stack: ["HTML","CSS","JavaScript"],
    image: netflixImage,
    github: "https://github.com/raheelazaman/Netflix-Clone.git",
    demo: "https://netflix-clone-henna-eight.vercel.app/",
    featured: true,
  },
    {
    id: "project-three",
    title: "Backend API Project",
    description:
      "A fully functional REST API for a Blog Platform built with Node.js and Express.js. Features include CRUD operations for Posts and Comments, pagination, input validation, request logging, error handling, and in-memory data storage. Includes a Postman collection for API testing.",
    stack: ["Express — web framework",
            "dotenv — environment variables (PORT)",
            "morgan — standard HTTP access logging",
            "nodemon — dev-only auto-restart"],
    image:blogAPIImage,
    github: "https://github.com/raheelazaman/Blog-API-Project.git",
    demo: "https://blog-api-project-one.vercel.app/",
    featured: false,
  },
   {
    id: "project-four",
    title: "Personal Portfolio",
    description:
      "A modern and responsive personal portfolio built with React and Vite, featuring smooth animations, reusable components, dark theme UI, and project showcases. Designed to highlight my skills, experience, and full-stack development work.",
    stack: ["React+Vite",
            "Tailwind CSS",
            "React Icons",
            "Framer Motion"],
    image: portFolio,
    github: null,
    demo: null,
    featured: true,
  },
];

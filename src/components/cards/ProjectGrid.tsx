import ProjectCard from "./ProjectCard";
import codeCampus from "@/assets/images/codecampus.jpg";
import qcucafe from "@/assets/images/qcucafe.jpg";
import portfolio from "@/assets/images/portfoliosite.png";
import fwd from "@/assets/images/fwd-portal.png";
import monetra from "@/assets/images/monetra.png";
import sfes from "@/assets/images/sfes.png";

type Project = {
  id: number;
  title: string;
  image: string;
  description: string;
  demoLink?: string;
  projectLink?: string;
  codeLink: string;
  techStack: string[];
  role: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Student-Faculty Evaluation",
    image: sfes,
    demoLink: "/demo/sfes",
    description:
      "Developed a student-faculty evaluation system designed for Quezon City University to modernize faculty evaluation and academic management processes through a centralized online platform. It features role-based access control, JWT authentication, OTP-verified evaluation sessions, rate limiting, and confidential student feedback, alongside comprehensive registrar and guidance management modules.",
    projectLink: "https://sfes-frontend.vercel.app/",
    codeLink: "https://github.com/Solelyy/sfes-springboot",
    techStack: [
      "Next.js",
      "Spring Boot",
      "Spring Security",
      "Redis",
      "Tanstack Query",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "PostgreSQL",
      "Supabase",
    ],
    role: "Full-Stack Developer",
  },
  {
    id: 2,
    title: "FWD Employee Portal",
    image: fwd,
    demoLink: "/demo/fwd",
    description:
      "Implements secure routing and session-based authentication, integrates with backend APIs for real-time data, and focuses on reusable, type-safe components and scalable UI architecture. Serves as project manager and frontend developer for an employee portal in a construction company, building responsive interfaces for attendance tracking, reimbursements, and cash advance requests with camera and GPS integration, following an evolutionary development model.",
    projectLink: "https://fwd-frontend.vercel.app",
    codeLink: "https://github.com/Solelyy/FWD-Frontend",
    techStack: [
      "Next.js",
      "Tanstack Query",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "NestJS",
      "PostgreSQL",
      "Supabase",
    ],
    role: "Frontend Developer & Project Manager",
  },
  {
    id: 3,
    title: "Monetra: Simple Banking System",
    image: monetra,
    description:
      "Built to practice full-stack development and modern authentication using HTTP-only cookies. Actively under development.",
    demoLink: "/demo/monetra",
    projectLink: "https://monetra-mu.vercel.app/",
    codeLink: "https://github.com/Solelyy/monetra-frontend",
    techStack: [
      "React",
      "Tanstack Query",
      "Typescript",
      "Shadcn",
      "PostreSQL",
      "Spring Boot",
      "Supabase",
    ],
    role: "Full-Stack Developer",
  },
  {
    id: 4,
    title: "Portfolio Site",
    image: portfolio,
    description:
      "Designed and built my personal portfolio website using React, TypeScript, and Tailwind CSS to showcase my projects and skills. Focused on responsive, component-based UI design, reusable components, and light/dark mode support.",
    codeLink: "https://github.com/Solelyy/jessa-portfolio-site",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    role: "Frontend Developer",
  },
  {
    id: 5,
    title: "CodeCampus: Gamified Coding Platform",
    image: codeCampus,
    demoLink: "/demo/codecampus",
    description:
      "A gamified coding platform that helps students practice programming through structured activities, automated code evaluation, and leaderboards. I developed the backend REST API using Spring Boot, implemented JWT-based authentication with role-based access, and handled activity and submission management for instructors and students.",
    codeLink: "https://github.com/Solelyy/CodeCampus-Springboot",
    techStack: [
      "Spring Boot",
      "Vanilla JS",
      "HTML",
      "CSS",
      "MySQL",
      "REST API",
    ],
    role: "Full-Stack Developer",
  },
  {
    id: 6,
    title: "QCU Café Inventory & POS",
    image: qcucafe,
    demoLink: "/demo/qcucafe",
    description:
      " A point-of-sale system with integrated inventory management designed for a small school café. Built during my first year of college, the system automatically tracks sales and deducts inventory items, helping reduce manual stock monitoring and errors.",
    codeLink: "https://github.com/Solelyy/QCUCafe",
    techStack: ["Java", "JavaFX", "CSS", "MySQL"],
    role: "Full-Stack Developer",
  },
];

export default function ProjectGrid() {
  return (
    <section className="mt-10" id="projects">
      <p className="text-center text-lg opacity-40">My Projects</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 2xl:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

import ProjectCard from "./ProjectCard";
import codeCampus from "@/assets/images/codecampus.jpg";
import qcucafe from "@/assets/images/qcucafe.jpg";
import portfolio from "@/assets/images/portfoliosite.png";
import fwd from "@/assets/images/fwd-portal.png";
import monetra from "@/assets/images/monetra.png";
import sfes from "@/assets/images/sfes.png";
import qcmuseum from "@/assets/images/qc-museum.png";

type Project = {
  id: number;
  title: string;
  image: string;
  description: string;
  demoLink?: string;
  projectLink?: string;
  codeLink?: string;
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
    title: "QC Museum",
    image: qcmuseum,
    description:
      "A web platform for Quezon City residents, students, tourists, and cultural enthusiasts to discover museums and cultural institutions. It provides museum information and features to help users explore local heritage, find destinations, and plan visits.",
    projectLink: "https://qc-museum.vercel.app/",
    techStack: ["Next.js", "Three.js", "Typescript"],
    role: "Frontend Developer",
  },
  {
    id: 4,
    title: "Monetra: Simple Banking System",
    image: monetra,
    description:
      "A personal learning project built to practice Java and Spring Boot, explore backend development concepts, and gain hands-on experience with REST APIs, authentication using HTTP-only cookies, and database integration.",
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
    id: 5,
    title: "Portfolio Site",
    image: portfolio,
    description:
      "Designed and built my personal portfolio website using React, TypeScript, and Tailwind CSS to showcase my projects and skills. Focused on responsive, component-based UI design, reusable components, and light/dark mode support.",
    codeLink: "https://github.com/Solelyy/jessa-portfolio-site",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    role: "Frontend Developer",
  },
  {
    id: 6,
    title: "CodeCampus: Gamified Coding Platform",
    image: codeCampus,
    description:
      "A gamified coding platform where students practice programming through activities, automated evaluation, and leaderboards. Developed backend REST APIs using Spring Boot, implementing JWT authentication, role-based access, and activity and submission management.",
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
    id: 7,
    title: "QCU Café Inventory & POS",
    image: qcucafe,
    description:
      "A point-of-sale system with integrated inventory management designed for a small school café. Developed during my first year of college, the system automates sales tracking, inventory deductions, and stock monitoring to significantly reduce manual work and errors.",
    codeLink: "https://github.com/Solelyy/QCUCafe",
    techStack: ["Java", "JavaFX", "CSS", "MySQL"],
    role: "Full-Stack Developer",
  },
];

export default function ProjectGrid() {
  return (
    <section className="mt-8 sm:mt-10" id="projects">
      <p className="text-center text-lg opacity-40">My Projects</p>

      <div className="mt-5 sm:mt-6 grid grid-cols-1 min-[930px]:grid-cols-2 2xl:grid-cols-4 gap-4 sm:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

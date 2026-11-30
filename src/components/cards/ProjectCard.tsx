import { TvMinimalPlay, Globe, FolderCode } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getTechnologyBadgeClass } from "@/lib/technologyColors";

type ProjectCardProps = {
  title: string;
  image: string;
  description: string;
  demoLink?: string;
  projectLink?: string;
  codeLink?: string;
  techStack: string[];
  role: string;
};

export default function ProjectCard({
  title,
  image,
  description,
  demoLink,
  projectLink,
  codeLink,
  techStack,
  role,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const visibleTech = techStack.slice(0, 4);
  const remainingTech = techStack.slice(4);
  const secondaryActionClass =
    "bg-white dark:bg-darkBg border border-lightBorder dark:border-darkBorder py-2 px-4 rounded-md text-black dark:text-white flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-darkBorder transition flex-1 min-w-0 whitespace-nowrap";

  useLayoutEffect(() => {
    const descriptionElement = descriptionRef.current;
    if (!descriptionElement) return;

    const measureOverflow = () => {
      if (expanded) {
        setCanExpand(true);
        return;
      }

      setCanExpand(
        descriptionElement.scrollHeight > descriptionElement.clientHeight + 1,
      );
    };

    measureOverflow();
    const observer = new ResizeObserver(measureOverflow);
    observer.observe(descriptionElement);

    return () => observer.disconnect();
  }, [description, expanded]);

  useEffect(() => {
    if (!techOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTechOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [techOpen]);

  return (
    <div className="h-full bg-white dark:bg-darkCard border border-lightBorder dark:border-darkBorder rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col card-shadow">
      {/* Image */}
      <div className="border border-lightBorder dark:border-darkBorder h-44 sm:h-48 rounded-md overflow-hidden">
        <img
          src={image}
          alt={`${title} project preview`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="mt-4 flex flex-col flex-1">
        <div>
          <h3 className="text-gray-900 dark:text-white font-semibold text-lg leading-snug">
            {title}
          </h3>

          <p className="text-xs uppercase tracking-wide text-accent/80 mt-1.5 font-medium">
            {role}
          </p>
        </div>

        <p
          ref={descriptionRef}
          className={`mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 transition-all ${expanded ? "" : "line-clamp-4"} `}
        >
          {description}
        </p>

        {canExpand && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-1 text-xs text-accent hover:underline self-start"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        {/*Tech stack used*/}
        <div className="mt-5 min-h-10">
          <div
            className="relative flex flex-wrap content-start gap-2"
            aria-label={`Technologies used: ${techStack.join(", ")}`}
          >
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className={`text-xs font-medium px-3 py-1 rounded-full border ${getTechnologyBadgeClass(tech)}`}
              >
                {tech}
              </span>
            ))}
            {remainingTech.length > 0 && (
              <button
                type="button"
                aria-expanded={techOpen}
                aria-label={`Show ${remainingTech.length} more technologies`}
                onClick={() => setTechOpen(!techOpen)}
                className="text-xs font-medium px-3 py-1 rounded-full border border-lightBorder dark:border-darkBorder text-gray-500 dark:text-gray-400 hover:border-accent hover:text-accent transition-colors"
              >
                +{remainingTech.length} more
              </button>
            )}

            {techOpen && (
              <div className="absolute left-0 top-full z-10 mt-2 w-56 rounded-lg border border-lightBorder dark:border-darkBorder bg-white dark:bg-darkBg p-3 shadow-lg">
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  More technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {remainingTech.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getTechnologyBadgeClass(tech)}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col min-[930px]:flex-row 2xl:flex-col gap-3 mt-auto pt-2 text-sm w-full">
          {demoLink && (
            <Link
              to={demoLink}
              className="bg-accent py-2 px-4 rounded-md text-white flex items-center justify-center gap-2 hover:opacity-90 transition flex-1 min-w-0 whitespace-nowrap"
            >
              <TvMinimalPlay size={15} />
              Watch Demo
            </Link>
          )}

          {projectLink && (
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className={
                demoLink
                  ? secondaryActionClass
                  : "bg-accent py-2 px-4 rounded-md text-white flex items-center justify-center gap-2 hover:opacity-90 transition flex-1 min-w-0 whitespace-nowrap"
              }
            >
              <Globe size={15} />
              View Website
            </a>
          )}

          {codeLink && (
            <a
              href={codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className={
                projectLink || demoLink
                  ? secondaryActionClass
                  : "bg-accent py-2 px-4 rounded-md text-white flex items-center justify-center gap-2 hover:opacity-90 transition flex-1 min-w-0 whitespace-nowrap"
              }
            >
              <FolderCode size={15} />
              See Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

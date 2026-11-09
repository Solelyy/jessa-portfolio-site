import { useEffect, useState } from "react";
import searchIcon from "@/assets/icons/search-icon.svg";

const RESUME_PATH = "/Jessa_Gozun_Resume.pdf";

export default function ResumeCard() {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState(false);

  const openResume = () => {
    setError(false);
    setIsOpen(true);
  };

  //disable scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  return (
    <>
      {/* Resume Card */}
      <section className="bg-white dark:bg-darkCard border border-lightBorder dark:border-darkBorder p-5 sm:p-6 rounded-2xl h-full card-shadow">
        <div className="flex justify-between items-center gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-accent font-semibold">
              2026 CV
            </p>
            <p className="text-2xl sm:text-3xl mt-1">Resume</p>
          </div>
          <button
            type="button"
            aria-label="Open resume"
            className="h-10 w-10 shrink-0"
            onClick={openResume}
          >
            <img src={searchIcon} alt="" className="h-7" />
          </button>
        </div>
      </section>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white dark:bg-darkCard w-11/12 md:w-4/5 lg:w-3/5 h-4/5 rounded-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              aria-label="Close resume"
              className="absolute top-4 right-4 text-black dark:text-white,hover:text-accent hover:text-accent text-xl font-bold z-10"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            {/* PDF */}
            {!error && (
              <iframe
                src={RESUME_PATH}
                title="Jessa Gozun Resume"
                className="w-full h-full"
                onLoad={(e) => {
                  const doc = e.currentTarget.contentDocument;
                  if (doc?.contentType === "text/html") {
                    setError(true);
                  }
                }}
              />
            )}

            {/* Fallback */}
            {error && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                Resume not found
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

import myPic from "@/assets/images/myself.jpg";

export default function ProfileCard() {
  const goToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="flex flex-col sm:flex-row justify-center h-full gap-6 sm:gap-8 lg:gap-10 items-center p-6 sm:p-8 lg:p-10 bg-white dark:bg-darkCard border border-lightBorder dark:border-darkBorder rounded-2xl card-shadow">
      {/* Image container */}
      <div className="relative flex items-center justify-center shrink-0">
        <img
          src={myPic}
          alt="My picture"
          className="h-52 w-52 sm:h-60 sm:w-56 lg:h-72 lg:w-56 object-cover rounded-xl shadow-md shrink-0"
        />
      </div>

      <div className="text-center sm:text-left max-w-md lg:max-w-lg">
        <h1 className="font-semibold text-2xl lg:text-3xl text-gray-900 dark:text-white">
          Hi, I'm <span className="text-accent">Jessa Gozun</span>
        </h1>
        <p className="text-accent/80 mt-2 text-base sm:text-lg lg:text-xl font-medium">
          Aspiring Software Engineer
        </p>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
          I'm passionate about building modern, scalable web applications and
          crafting intuitive user experiences. I continuously grow as a
          developer by working on real-world projects and deepening my knowledge
          of both frontend and backend development.
        </p>

        <button
          onClick={goToProjects}
          className="bg-accent hover:bg-accent/90 text-white font-medium px-6 py-2.5 rounded-lg mt-6 transition-all duration-300 shadow-sm hover:shadow-md w-full"
        >
          View Projects
        </button>
      </div>
    </section>
  );
}

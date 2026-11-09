import LocationCard from "@/components/cards/LocationCard";
import ProfileCard from "@/components/cards/ProfileCard";
import ProjectGrid from "@/components/cards/ProjectGrid";
import ResumeCard from "@/components/cards/ResumeCard";
import TechStack from "@/components/cards/TechStack";

import { motion } from "framer-motion";
import { item } from "@/lib/animations";

export default function Home() {
  return (
    <main className="flex flex-col gap-5 mt-8 mb-8 sm:gap-6 sm:mt-10 sm:mb-10 md:m-12">

      {/* Profile Section */}
      <div className="flex flex-col min-[930px]:flex-row min-[930px]:items-stretch gap-4 sm:gap-5">
        <motion.div
          className="w-full min-[930px]:w-3/5 min-[930px]:flex-1"
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
        >
          <ProfileCard />
        </motion.div>

        <div className="w-full min-[930px]:w-2/5 flex flex-col gap-4">
          <motion.div
            className="flex-1"
            variants={item}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            <ResumeCard />
          </motion.div>

          <motion.div
            className="flex-1"
            variants={item}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, margin: "-100px" }}
          >
            <LocationCard />
          </motion.div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <motion.div
        variants={item}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-100px" }}
      >
        <TechStack />
      </motion.div>

      {/* Projects Section */}
      <motion.div
        variants={item}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-100px" }}
      >
        <ProjectGrid />
      </motion.div>

    </main>
  );
}

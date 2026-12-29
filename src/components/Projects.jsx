import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/content";

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1184px] px-8 pt-22">
      <SectionTitle>Projects</SectionTitle>
      <div className="flex flex-col gap-7">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;

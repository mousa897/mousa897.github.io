import SectionTitle from "./SectionTitle";
import { skills } from "../data/content";

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1184px] px-8 py-24">
      <SectionTitle>Skills</SectionTitle>
      <ul className="flex flex-wrap gap-2.5 font-display text-lg leading-[1.3] font-medium">
        {skills.map((skill) => (
          <li key={skill} className="rounded-full bg-card px-4.5 pt-2 pb-2.5">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;

import SectionTitle from "./SectionTitle";
import { experience } from "../data/content";

const dateStyle =
  "mt-4.5 font-display text-[21px] leading-[1.2] font-bold tracking-[-0.015em] text-accent";
const titleStyle = "mt-1.5 text-lg leading-[1.35] font-semibold";

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1184px] px-8 pt-24">
      <SectionTitle>Experience</SectionTitle>

      <ol className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-y-11">
        {experience.map((stop) => (
          <li key={stop.date} className="pr-8">
            <div aria-hidden="true" className="-mr-8 flex items-center">
              <span className="size-5.5 shrink-0 rounded-full bg-accent" />
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="h-3 min-w-0 flex-1 overflow-visible"
              >
                {/* non-scaling-stroke keeps the line 3px thick however wide it stretches. */}
                <path
                  d={stop.line}
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray={stop.dotted ? "1 10" : undefined}
                  className="fill-none stroke-accent stroke-3 [stroke-linecap:round]"
                />
              </svg>
            </div>
            <p className={dateStyle}>{stop.date}</p>
            <h3 className={titleStyle}>{stop.title}</h3>
            <p className="mt-1 text-muted">{stop.place}</p>
            {stop.text && <p className="mt-3">{stop.text}</p>}
          </li>
        ))}

        <li>
          <span
            aria-hidden="true"
            className="block size-5.5 rounded-full border-3 border-accent"
          />
          <p className={dateStyle}>Next</p>
          <h3 className={titleStyle}>
            <span className="relative inline-block">
              Open to junior roles
              <svg
                aria-hidden="true"
                viewBox="0 0 200 50"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -top-[9px] -left-3.5 h-[calc(100%+18px)] w-[calc(100%+28px)] max-w-none overflow-visible"
              >
                <path
                  d="M38 8 C92 -2 186 2 194 24 S120 49 66 46 S2 38 7 22 S62 3 132 6"
                  vectorEffect="non-scaling-stroke"
                  className="fill-none stroke-accent stroke-[2.4] [stroke-linecap:round]"
                />
              </svg>
            </span>
          </h3>
          <a
            href="#contact"
            className="mt-4 inline-block font-semibold text-accent underline hover:text-night"
          >
            Contact me
          </a>
        </li>
      </ol>
    </section>
  );
}

export default Experience;

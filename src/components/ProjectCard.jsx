function ProjectCard({ project }) {
  const { title, text, detail, stack, demo, code, codeNote, note, image, alt, tilt, tape } = project;

  return (
    // "group" lets the screenshot react when any part of the card is hovered.
    <article className="group flex flex-wrap overflow-hidden rounded-[22px] bg-card">
      <div className="min-w-0 flex-[1_1_290px] p-[clamp(26px,3.4vw,44px)]">
        <h3 className="font-display text-[clamp(25px,2.4vw,30px)] leading-[1.15] font-bold tracking-[-0.02em]">
          {title}
        </h3>
        <p className="mt-3.5 text-lg leading-[1.6]">{text}</p>
        <p className="mt-3">{detail}</p>
        <p className="mt-4.5 font-semibold">{stack}</p>

        <div className="mt-7 flex flex-wrap items-center gap-x-5.5 gap-y-3 font-semibold">
          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${title} live demo`}
            className="rounded-full bg-accent px-6 py-3 text-white transition-colors hover:bg-night"
          >
            Live demo
          </a>
          {code ? (
            <a
              href={code}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} code on GitHub`}
              className="py-2 underline hover:text-accent"
            >
              Code
            </a>
          ) : (
            <span className="font-normal">{codeNote}</span>
          )}
        </div>

        {note && (
          <p className="mt-2.5 flex items-center gap-2 font-hand text-xl leading-[1.2] text-accent">
            <svg
              aria-hidden="true"
              viewBox="0 0 34 30"
              className="w-8.5 shrink-0 fill-none stroke-current stroke-[2.4] [stroke-linecap:round] [stroke-linejoin:round]"
            >
              <path d="M31 25 C19 27 10 20 9 5 M3 11 L9 4 L16 10" />
            </svg>
            {note}
          </p>
        )}
      </div>

      <div className="flex min-w-0 flex-[1.35_1_300px] items-center px-[5%] py-10">
        <div className="relative">
          <img
            src={image}
            alt={alt}
            width="1280"
            height="800"
            loading="lazy"
            className={`h-auto w-full rounded-[14px] shadow-[0_24px_60px_rgb(20_20_45/0.2)] transition-transform duration-500 ease-soft group-hover:scale-[1.01] group-hover:rotate-0 ${tilt}`}
          />
          <span
            aria-hidden="true"
            className={`absolute -top-3.5 h-7.5 w-26 bg-[rgb(176_150_226/0.72)] ${tape}`}
          />
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;

import { links } from "../data/content";

function Contact() {
  return (
    <footer id="contact" className="bg-night text-page">
      <div className="mx-auto max-w-[1184px] px-8 py-18">
        <p className="max-w-[34em] text-lg leading-[1.6] text-mist">
          I studied software engineering in Istanbul and I'm based in Amman. Most of my recent work
          is on the backend, and I build the React side too.
        </p>
        <h2 className="mt-7 font-display text-[clamp(36px,4vw,48px)] leading-[1.1] font-bold tracking-[-0.03em]">
          Let's talk
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3.5 font-semibold">
          <a
            href={`mailto:${links.email}`}
            className="rounded-full bg-white px-6 py-3 text-night transition-colors hover:bg-lilac"
          >
            {links.email}
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="py-2 underline hover:text-lilac">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="py-2 underline hover:text-lilac">
            LinkedIn
          </a>
          <a href={links.cv} download className="py-2 underline hover:text-lilac">
            CV
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Contact;

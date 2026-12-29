import Header from "./Header";
import ArabicName from "./ArabicName";
import photo from "../assets/mousa.webp";
import { links } from "../data/content";

function Hero() {
  return (
    <section className="overflow-hidden bg-night text-page">
      <div className="mx-auto max-w-[1184px] px-8">
        <Header />

        <div className="flex flex-col justify-between gap-x-16 gap-y-6 pt-6 lg:flex-row lg:items-end">
          <div className="max-w-[560px] min-w-0 flex-1 animate-from-left pt-10 pb-9 lg:self-center lg:pb-22">
            <h1 className="font-display text-[clamp(44px,5.4vw,68px)] leading-[1.02] font-bold tracking-[-0.035em]">
              Mousa <span className="text-lilac">Ali</span>
            </h1>

            {/* pathLength="1" lets the CSS draw animation treat any line as length 1. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 300 22"
              className="mt-0.5 w-[min(300px,78%)] overflow-visible"
            >
              <path
                d="M3 13 C48 5 96 6 141 10 S238 15 297 5 M40 19 C96 13 168 14 226 18"
                pathLength="1"
                strokeDasharray="1"
                className="animate-draw fill-none stroke-lilac stroke-4 [stroke-linecap:round]"
              />
            </svg>

            <p className="mt-5 max-w-[25em] text-xl leading-normal">
              I'm a software engineer who builds products end to end: the data model, the API and the
              interface people use. Most of my work so far is full stack, with React, Node.js, Express
              and MongoDB.
            </p>
            <p className="mt-3 text-mist">
              Most recently a developer intern at Orange Innovation Hub.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 font-semibold">
              <a
                href={links.cv}
                download
                className="rounded-full bg-white px-6 py-3 text-night transition-colors hover:bg-lilac"
              >
                Download CV
              </a>
              <a href={links.github} target="_blank" rel="noreferrer" className="py-2.5 underline hover:text-lilac">
                GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="py-2.5 underline hover:text-lilac">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-70 shrink-0 sm:w-80 lg:mr-[min(8.4vw,104px)] lg:ml-0 lg:w-[min(32vw,394px)]">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 aspect-square w-[122%] -translate-x-1/2 translate-y-[10%] rounded-full bg-orb"
            />
            <ArabicName />
            <img
              src={photo}
              width="820"
              height="1179"
              alt="Mousa Ali smiling in a dark suit and red tie"
              className="relative h-auto w-full animate-rise"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

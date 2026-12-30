
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Network,
  Lightbulb,
  GraduationCap,
  Sparkles,
  FileSearch,
  Github,
} from "lucide-react";

import {
  SketchDefs,
  Leaf,
  GraphDoodle,
  Sparkle,
  Arrow,
} from "../components/Doodles";

const features = [
  {
    icon: BookOpen,
    title: "Your research library",
    description:
      "Keep your research papers organised in one private, accessible workspace.",
    color: "bg-sage/40",
  },
  {
    icon: Network,
    title: "Connected knowledge",
    description:
      "Explore relationships between papers, concepts and research topics through interactive graphs.",
    color: "bg-beige",
  },
  {
    icon: Lightbulb,
    title: "Discover research gaps",
    description:
      "Identify unexplored directions and opportunities hidden within your literature.",
    color: "bg-mustard/20",
  },
  {
    icon: GraduationCap,
    title: "Your research mentor",
    description:
      "Get AI-assisted guidance to understand papers and navigate your research journey.",
    color: "bg-terracotta/15",
  },
];

export default function Landing() {
  return (
    <div className="relative min-h-full overflow-hidden text-ink">
      <SketchDefs />

      {/* Navigation */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <Link to="/" className="flex items-center gap-2">
          <Network size={27} className="text-forest" />
          <span className="font-display text-xl font-bold">
            ResearchGraph
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium">
          <a
            href="#features"
            className="hidden transition hover:text-forest sm:block"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="hidden transition hover:text-forest sm:block"
          >
            How it works
          </a>

          <Link
            to="/login"
            className="text-forest transition hover:underline"
          >
            Sign in
          </Link>

          <Link
            to="/signup"
            className="rounded-xl border-2 border-ink bg-forest px-4 py-2 font-semibold text-ivory shadow-[3px_3px_0px_#2b2a26] transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#2b2a26]"
          >
            Get started
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 pt-10 md:grid-cols-2 md:px-10 md:pb-24 md:pt-16">
          <Leaf className="absolute -left-5 top-12 hidden h-32 w-20 opacity-50 lg:block" />

          <div className="rise relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-forest/30 bg-sage/20 px-3 py-1.5 text-xs font-semibold text-forest">
              <Sparkles size={14} />
              A workspace for curious minds
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Make sense of
              <span className="text-forest"> research.</span>
              <br />
              Discover what
              <span className="text-terracotta"> comes next.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-ink/70 md:text-lg">
              ResearchGraph helps you organise academic papers, connect ideas,
              explore research gaps and move from reading literature to
              discovering new possibilities.
            </p>

            <p className="mt-3 font-hand text-2xl text-forest">
              Your research journey, connected.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-forest px-5 py-3 text-sm font-semibold text-ivory shadow-[4px_4px_0px_#2b2a26] transition hover:-translate-y-1 hover:shadow-[5px_5px_0px_#2b2a26]"
              >
                Get started
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-ink/60 bg-ivory px-5 py-3 text-sm font-semibold transition hover:bg-beige"
              >
                Sign in
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-ink/55">
              <span className="h-2 w-2 rounded-full bg-forest" />
              A more connected way to explore research
            </div>
          </div>

          {/* Illustration */}
          <div className="relative mx-auto w-full max-w-lg rise">
            <div className="absolute -right-2 top-0 h-24 w-24 rounded-full bg-sage/30 blur-2xl" />

            <div className="sketch sketch-hover relative rotate-1 p-5 md:p-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-hand text-xl text-forest">
                  Ideas in connection...
                </span>
                <Sparkle className="h-9 w-9" />
              </div>

              <GraphDoodle className="mx-auto w-full max-w-md" />

              <div className="mt-1 flex items-center justify-between border-t border-sand pt-3">
                <span className="text-xs text-ink/55">
                  Papers · Concepts · Connections
                </span>
                <Network size={18} className="text-forest" />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 rotate-[-4deg] rounded-xl border-2 border-ink/70 bg-beige px-4 py-2 shadow-sm">
              <p className="font-hand text-lg text-forest">
                Connect the dots!
              </p>
            </div>

            <div className="absolute -right-2 top-1/3 hidden rounded-xl border border-ink/30 bg-ivory px-3 py-2 shadow-sm sm:block">
              <div className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                Explore new ideas
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-y border-sand/70 bg-beige/45 px-5 py-16 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 font-hand text-2xl text-forest">
                Everything in one place
              </p>

              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                From scattered papers to connected ideas
              </h2>

              <p className="mt-3 text-sm leading-6 text-ink/65">
                Bring structure to your literature review and make your
                research process easier to navigate.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, description, color }, i) => (
                <article
                  key={title}
                  className="sketch sketch-hover rise p-5"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-ink/20 ${color}`}
                  >
                    <Icon size={22} className="text-forest" />
                  </div>

                  <h3 className="font-display text-xl font-semibold">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-ink/65">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20"
        >
          <div className="mb-10 text-center">
            <p className="font-hand text-2xl text-forest">
              A simple research flow
            </p>

            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Start with a paper. Follow the ideas.
            </h2>
          </div>

          <div className="grid items-center gap-5 md:grid-cols-3">
            <div className="sketch sketch-hover p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage/40">
                <FileSearch className="text-forest" size={23} />
              </div>
              <p className="mb-1 font-hand text-xl text-forest">Step 01</p>
              <h3 className="font-display text-xl font-semibold">
                Add your papers
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                Upload and organise the research papers you want to explore.
              </p>
            </div>

            <div className="hidden justify-center md:flex">
              <Arrow className="w-16" />
            </div>

            <div className="sketch sketch-hover p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-mustard/20">
                <Network className="text-forest" size={23} />
              </div>
              <p className="mb-1 font-hand text-xl text-forest">Step 02</p>
              <h3 className="font-display text-xl font-semibold">
                Explore connections
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                Discover relationships between papers, topics and concepts.
              </p>
            </div>

            <div className="hidden justify-center md:flex">
              <Arrow className="w-16" />
            </div>

            <div className="sketch sketch-hover p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/15">
                <Lightbulb className="text-forest" size={23} />
              </div>
              <p className="mb-1 font-hand text-xl text-forest">Step 03</p>
              <h3 className="font-display text-xl font-semibold">
                Find new directions
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                Investigate research gaps and possible directions for further
                exploration.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 pb-16 md:px-10 md:pb-20">
          <div className="sketch relative mx-auto max-w-5xl overflow-hidden bg-sage/25 px-6 py-12 text-center md:px-12">
            <Leaf className="absolute -bottom-8 -left-2 h-32 w-20 opacity-60" />
            <Sparkle className="absolute right-5 top-5 h-10 w-10" />

            <p className="font-hand text-2xl text-forest">
              Ready to connect your research?
            </p>

            <h2 className="mx-auto mt-2 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
              Give your research ideas a place to grow.
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink/65">
              Create your workspace and start exploring your research
              literature in a more connected way.
            </p>

            <Link
              to="/signup"
              className="mt-7 inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-forest px-5 py-3 text-sm font-semibold text-ivory shadow-[4px_4px_0px_#2b2a26] transition hover:-translate-y-1"
            >
              Create your workspace
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-sand bg-beige/40 px-5 py-6 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-ink/60 sm:flex-row">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-ink">
            <Network size={18} className="text-forest" />
            ResearchGraph
          </Link>

          <p className="text-xs">
            A little more clarity in every research journey.
          </p>

          <a
            href="https://github.com/shristi005/ResearchGraph"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-forest"
          >
            <Github size={17} />
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

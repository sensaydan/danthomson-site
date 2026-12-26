import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { books } from "@/lib/books";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Dan Thomson's projects: Sensay, Sensay Island, Draftr, CLONEZ, Expat Bro, Know-It-All, five books, and angel investments in AI, Web3, and hospitality startups.",
  alternates: { canonical: "/projects" },
  openGraph: {
    url: "/projects",
    title: "Projects | Dan Thomson",
    description:
      "Sensay AI, current and past ventures, five books including the digital immortality trilogy, and angel investments across AI, Web3, and hospitality.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Dan Thomson",
    description:
      "Sensay AI, side ventures, books on digital immortality, and angel investments.",
  },
};

const islandPress = [
  {
    outlet: "CNN",
    date: "May 2026",
    summary: "Interview on the idea, the risks and what could go wrong",
    url: "https://www.cnn.com/travel/country-governed-by-ai-sensay-philippines",
  },
  {
    outlet: "UNILAD",
    date: "May 2026",
    summary: "Inside the island and its 12,000 would-be e-residents",
    url: "https://www.unilad.com/technology/worlds-first-ai-governed-country-run-dead-politicians-965681-20260521",
  },
  {
    outlet: "TechRadar",
    date: "June 2025",
    summary: "A sceptical look at government by AI",
    url: "https://www.techradar.com/computing/artificial-intelligence/this-island-is-getting-the-worlds-first-ai-government-but-ive-read-this-story-before-and-it-doesnt-end-well",
  },
  {
    outlet: "Globetrender",
    date: "June 2025",
    summary: "The launch and the full AI cabinet",
    url: "https://globetrender.com/2025/06/03/sensay-island-world-first-ai-governed-nation/",
  },
];

const featuredVentures = [
  {
    name: "Draftr",
    url: "https://draftr.co",
    description: "Email AI that learns your voice and pre-drafts your replies.",
  },
  {
    name: "CLONEZ",
    url: "https://clonez.io",
    description: "An AI twin that makes your social videos while you run your business.",
  },
  {
    name: "Expat Bro",
    url: "https://expatbro.co",
    description: "Straight-talking guides to moving to and living in Latin America.",
  },
  {
    name: "Know-It-All",
    url: "https://knowitallgame.co.uk",
    description: "A party game where you bet on what your friends know.",
  },
];

const otherVentures = [
  { name: "$SNSY", url: "https://snsy.ai" },
  { name: "KOLZ", url: "https://kolz.chat" },
  { name: "Trima", url: "https://trima.co.uk" },
  { name: "TutorBud", url: "https://tutorbud.co.uk" },
  { name: "Forget Me Not", url: null, note: "Coming soon" },
];

// Names only: these no longer have a live site to link to.
const pastVentures = [
  "CelebChat",
  "Key Person Replicas",
  "Eternas",
  "hirenet.ai",
  "MEtracker",
  "Twim",
  "NEXLY",
  "Dgaf.ai",
  "coachbeyond",
  "expertchat",
  "Rock Crypto Fund",
  "RESTEK",
  "Supernatural",
  "Pacifico Burritos",
  "Atlantic Sushi",
  "Paradise Tiki Bar",
  "Squish Juice",
  "Juice Club",
  "BYOC",
  "Zenna",
];

export default function ProjectsPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 md:py-24">
      <h1 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-4">
        Projects
      </h1>
      <p className="text-neutral-500 mb-12">
        From building AI companies to writing books to backing founders.
      </p>

      {/* Sensay */}
      <section id="sensay" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Current Focus
        </h2>
        <h3 className="text-lg font-semibold text-neutral-900 mb-2">Sensay</h3>
        <p className="text-neutral-600 text-sm leading-relaxed mb-4">
          As Founder & CEO of Sensay, I&apos;m leading the charge on digital immortality. 
          We&apos;re building AI technology that creates digital replicas of people - preserving 
          their knowledge, personality, and wisdom for future generations.
        </p>
        <p className="text-neutral-600 text-sm leading-relaxed mb-4">
          Our AI replicas aren&apos;t just chatbots. They capture the essence of a person: 
          how they think, what they know, their values and perspectives.
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a
            href="https://sensay.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 link"
          >
            sensay.io →
          </a>
          <a
            href="https://www.coingecko.com/en/coins/sensay"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900"
          >
            $SNSY Token
          </a>
        </div>
      </section>

      {/* Sensay Island */}
      <section id="sensay-island" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Sensay Island
        </h2>
        <Image
          src="/images/sensay-island.jpg"
          alt="Aerial view of a small forested island with a white sandbar, ringed by coral reef"
          width={1400}
          height={788}
          sizes="(min-width: 672px) 624px, 100vw"
          className="w-full h-auto rounded-lg mb-6"
        />
        <h3 className="text-lg font-semibold text-neutral-900 mb-2">
          What if an island were governed by AI?
        </h3>
        <p className="text-neutral-600 text-sm leading-relaxed mb-4">
          Sensay Island is a self-declared micronation in Palawan, the
          Philippines, and a live experiment in AI governance. Its cabinet is
          made up of 17 AI replicas of historical figures, with Marcus Aurelius
          as president and Winston Churchill as prime minister.
        </p>
        <a
          href="https://sensayisland.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-900 text-sm link"
        >
          sensayisland.com →
        </a>
        <h3 className="text-sm font-medium text-neutral-900 mt-8 mb-1">
          In the news
        </h3>
        <ul className="divide-y divide-neutral-100 text-sm">
          {islandPress.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-x-4 py-3 sm:flex-row sm:items-baseline"
              >
                <span className="w-28 flex-shrink-0 font-medium text-neutral-900 link">
                  {item.outlet}
                </span>
                <span className="flex-1 text-neutral-600 group-hover:text-neutral-900">
                  {item.summary}
                </span>
                <span className="text-xs text-neutral-500">{item.date}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Ventures Current */}
      <section id="ventures-current" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Featured Ventures
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {featuredVentures.map((venture) => (
            <a
              key={venture.name}
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-neutral-200 p-4 transition-colors hover:border-neutral-900"
            >
              <h3 className="font-medium text-neutral-900 text-sm">
                {venture.name}{" "}
                <span aria-hidden="true" className="text-neutral-400 group-hover:text-neutral-900">
                  →
                </span>
              </h3>
              <p className="text-neutral-500 text-sm mt-1">{venture.description}</p>
            </a>
          ))}
        </div>
        <p className="text-sm text-neutral-500 mt-6 mb-2">Also building</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {otherVentures.map((venture) => (
            <li key={venture.name}>
              {venture.url ? (
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-900 link"
                >
                  {venture.name}
                </a>
              ) : (
                <span className="text-neutral-600">
                  {venture.name}{" "}
                  <span className="text-neutral-500 text-xs">({venture.note})</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Ventures Past */}
      <section id="ventures-past" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Previous Ventures & Projects
        </h2>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-sm text-neutral-500">
          {pastVentures.map((venture) => (
            <li key={venture}>{venture}</li>
          ))}
        </ul>
      </section>

      {/* Books */}
      <section id="books" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Books
        </h2>
        <p className="text-neutral-600 text-sm leading-relaxed mb-6">
          A trilogy on what it means to live forever through technology, plus a
          thought experiment about building a new city and a novella.
        </p>
        <div className="space-y-4">
          {books.map((book) => (
            <div key={book.slug}>
              <h3 className="font-medium text-neutral-900 text-sm">
                <Link href={`/books/${book.slug}`} className="link">
                  {book.title}
                </Link>
              </h3>
              <p className="text-neutral-500 text-sm mb-2">{book.description}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <Link href={`/books/${book.slug}`} className="text-neutral-900 link">
                  Read more →
                </Link>
                {book.amazonUrl && (
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-500 hover:text-neutral-900"
                  >
                    Buy on Amazon
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm mt-6">
          <Link href="/books" className="text-neutral-900 link">All books →</Link>
        </p>
      </section>

      {/* Investments */}
      <section id="investments" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Angel Investing
        </h2>
        <p className="text-neutral-600 text-sm leading-relaxed mb-6">
          I invest up to $1M in early-stage startups and actively mentor founders. 
          If you&apos;re building something interesting in these spaces, I&apos;d love to talk.
        </p>
        <div className="space-y-3 text-sm">
          <div>
            <span className="font-medium text-neutral-900">AI & Machine Learning</span>
            <p className="text-neutral-500">
              Applications that enhance human capabilities and preserve human value.
            </p>
          </div>
          <div>
            <span className="font-medium text-neutral-900">Web3 & Blockchain</span>
            <p className="text-neutral-500">
              Decentralized technologies that give power back to users and creators.
            </p>
          </div>
          <div>
            <span className="font-medium text-neutral-900">Hospitality & Travel</span>
            <p className="text-neutral-500">
              As someone who&apos;s visited 120+ countries, I understand what makes 
              great travel experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Advisory */}
      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Advisory
        </h2>
        <p className="text-neutral-600 text-sm leading-relaxed">
          Beyond investing, I take on select advisory and board positions where 
          I can contribute strategic value - go-to-market strategy, fundraising guidance, 
          and scaling operations for AI and Web3 startups.
        </p>
      </section>

      {/* CTA */}
      <section className="pt-8 border-t border-neutral-100">
        <p className="text-sm text-neutral-500">
          Have a pitch?{" "}
          <a
            href="https://calendly.com/dan-thomson"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 link"
          >
            Book a call
          </a>
          {" "}or{" "}
          <Link href="/contact" className="text-neutral-900 link">
            send a message
          </Link>
          .
        </p>
      </section>
    </div>
  );
}

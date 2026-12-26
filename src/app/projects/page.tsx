import { Metadata } from "next";
import Link from "next/link";
import { books } from "@/lib/books";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Dan Thomson's projects: Sensay AI, ExpatBro, Know-It-All, MEtracker, five books, and angel investments in AI, Web3, and hospitality startups.",
  alternates: { canonical: "/projects" },
  openGraph: {
    url: "/projects",
    title: "Projects — Dan Thomson",
    description:
      "Sensay AI, current and past ventures, five books including the digital immortality trilogy, and angel investments across AI, Web3, and hospitality.",
  },
  twitter: {
    title: "Projects — Dan Thomson",
    description:
      "Sensay AI, side ventures, books on digital immortality, and angel investments.",
  },
};

const currentVentures = [
  { name: "Sensay", url: "https://sensay.io" },
  { name: "$SNSY", url: "https://snsy.ai" },
  { name: "Draftr", url: "https://draftr.co" },
  { name: "Trima", url: "https://trima.co.uk" },
  { name: "Forget Me Not", url: null, note: "Coming Soon" },
  { name: "Dgaf.ai", url: "https://dgaf.ai" },
  { name: "Clonez", url: "https://clonez.io" },
  { name: "Key Person Replicas", url: "https://kpreplicas.com" },
  { name: "CelebChat", url: "https://celebchat.app" },
  { name: "Twim", url: "https://twim.live" },
  { name: "NEXLY", url: "https://nexly.xyz" },
  { name: "hirenet.ai", url: "https://hirenet.ai" },
  { name: "Eternas", url: "https://eternas.ai" },
  { name: "KOLZ", url: "https://kolz.chat" },
  { name: "tutorbud", url: "https://tutorbud.co.uk" },
  { name: "coachbeyond", url: "https://coachbeyond.co.uk" },
  { name: "expertchat", url: "https://expertchat.co.uk" },
  { name: "ExpatBro", url: "https://expatbro.co" },
  { name: "Know-It-All", url: "https://knowitallgame.co.uk" },
  { name: "MEtracker", url: "https://metracker.live" },
];

const pastVentures = [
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

      {/* Ventures Current */}
      <section id="ventures-current" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Ventures - Current
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm">
          {currentVentures.map((venture) => (
            <div key={venture.name}>
              {venture.url ? (
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-neutral-900"
                >
                  {venture.name}
                </a>
              ) : (
                <span className="text-neutral-600">
                  {venture.name}
                  {venture.note && (
                    <span className="text-neutral-400 text-xs ml-1">({venture.note})</span>
                  )}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Ventures Past */}
      <section id="ventures-past" className="mb-12 scroll-mt-24">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Ventures - Past
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm text-neutral-500">
          {pastVentures.map((venture) => (
            <div key={venture}>{venture}</div>
          ))}
        </div>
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
              As someone who&apos;s visited 110 countries, I understand what makes 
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

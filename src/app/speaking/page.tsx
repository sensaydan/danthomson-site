import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Book Dan Thomson for speaking engagements on AI, digital immortality, Web3, entrepreneurship, angel investing, and the explorer's mindset.",
  alternates: { canonical: "/speaking" },
  openGraph: {
    url: "/speaking",
    title: "Speaking | Dan Thomson",
    description:
      "Keynotes, panels, corporate events, and university lectures on AI, digital immortality, Web3, and the future of human legacy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speaking | Dan Thomson",
    description:
      "Keynotes and panels on AI, digital immortality, Web3, and the explorer's mindset.",
  },
};

const stages = ["TEDAI", "Web Summit", "TOKEN2049", "HR Tech"];

const topics = [
  {
    title: "Digital Immortality & AI",
    description: "The future of preserving human consciousness and wisdom through AI technology.",
  },
  {
    title: "Building in Web3",
    description: "Lessons from building decentralized technology companies. What works, what doesn't.",
  },
  {
    title: "The Explorer's Mindset",
    description: "How travelling to 120+ countries shaped my approach to business and life.",
  },
  {
    title: "Philosophy in Business",
    description: "Applying philosophical thinking to entrepreneurship and decision-making.",
  },
  {
    title: "Angel Investing",
    description: "What I look for in founders and startups. Building ecosystems that foster innovation.",
  },
  {
    title: "The Future of Human Legacy",
    description: "How technology is changing what it means to be remembered.",
  },
];

export default function SpeakingPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 md:py-24">
      <h1 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-4">
        Speaking
      </h1>
      <p className="text-neutral-500 mb-4">
        I speak at conferences, corporate events, and universities about AI, 
        digital immortality, entrepreneurship, and the explorer&apos;s mindset.
      </p>
      <p className="mb-12">
        <a
          href="https://calendly.com/dan-thomson"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-900 text-sm link"
        >
          Book for an event →
        </a>
      </p>

      {/* Watch */}
      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Watch
        </h2>
        <a
          href="https://www.youtube.com/watch?v=HCB8GOCmyCE"
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          <span className="relative block overflow-hidden rounded-lg">
            <Image
              src="/images/web-summit-2025.jpg"
              alt=""
              width={1280}
              height={720}
              sizes="(min-width: 672px) 624px, 100vw"
              className="w-full h-auto"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900/80 transition-colors group-hover:bg-neutral-900"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
                <path d="M6 4l14 8-14 8z" />
              </svg>
            </span>
          </span>
          <span className="mt-3 block text-sm font-medium text-neutral-900 link">
            Web Summit 2025: AI offboarding
          </span>
          <span className="mt-1 block text-sm text-neutral-500">
            Watch on YouTube
          </span>
        </a>
      </section>

      {/* Topics */}
      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Topics
        </h2>
        <div className="space-y-4">
          {topics.map((topic) => (
            <div key={topic.title}>
              <h3 className="font-medium text-neutral-900 text-sm">{topic.title}</h3>
              <p className="text-neutral-500 text-sm">{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formats */}
      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Formats
        </h2>
        <ul className="space-y-2 text-sm text-neutral-600">
          <li>🎤 Keynote talks (30-60 minutes)</li>
          <li>💬 Panel discussions</li>
          <li>🎙️ Podcasts & interviews</li>
          <li>🏢 Corporate events</li>
          <li>🎓 University lectures</li>
          <li>🌐 Virtual events</li>
        </ul>
      </section>

      {/* Past Events */}
      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">
          Previous Appearances
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm font-medium text-neutral-900 sm:grid-cols-4">
          {stages.map((stage) => (
            <li key={stage}>{stage}</li>
          ))}
        </ul>
        <p className="text-sm text-neutral-500 mt-4">
          And more, including corporate keynotes, university lectures and
          podcasts. For references,{" "}
          <Link href="/contact" className="text-neutral-900 link">get in touch</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="pt-8 border-t border-neutral-100">
        <p className="text-sm text-neutral-500">
          Interested in having me speak?{" "}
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
            send an inquiry
          </Link>
          .
        </p>
      </section>
    </div>
  );
}

import Link from "next/link";
import Navigation from "./navigation";
import MainHeader from "./main-header";

export default function Component() {
  return (
    <div className="max-w-2xl mx-auto px-8 py-8">
      <Navigation />

      {/* Main Content */}
      <div className="max-w-2xl">
        {/* Header */}
        <MainHeader />

        {/* Bio Content */}
        <div className="space-y-6 text-gray-800 leading-relaxed text-xs">
          <p>
            It&apos;s Siddharth. I currently work with{" "}
            <Link
              href="https://timesofindia.indiatimes.com/"
              className="text-pink-400 hover:underline"
            >
              The Times of India
            </Link>{" "}
            as a full-stack engineer, where I handle their data pipelines and
            AI automations across the editorial workflow. Prior to that, I
            worked with a 3PL SaaS product called{" "}
            <Link
              href="https://cybership.io/"
              className="text-blue-400 hover:underline"
            >
              Cybership.io
            </Link>
            , where I handled product engineering for core end-to-end
            warehouse logistics workflows and on-call engineering. I&apos;ve
            also worked part-time with an AI automation lab based out of
            Germany, where I consulted and built solutions for Esports FIFA
            2025 and 2026.
          </p>

          <p>
            I&apos;m also passionate about open-source development and have
            contributed to projects like{" "}
            <Link
              href="https://daccotta.com/"
              className="text-yellow-500 hover:underline"
            >
              Daccotta
            </Link>
            , where I also handle remote collaboration with a community of
            25+ contributors.
          </p>

          <p>
            I'm a{" "}
            <Link href="#" className="text-blue-500 hover:underline">
              USICT, IP University
            </Link>{" "}
            student pursuing Computer Science Engineering. I moved to Delhi in
            2022 and have been actively involved in the tech community since
            then.
          </p>
        </div>
      </div>
    </div>
  );
}

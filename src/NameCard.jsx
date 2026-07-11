import { useState } from "react";

export default function NameCard() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={
        dark
          ? "dark min-h-screen w-full bg-neutral-950 text-neutral-100 transition-colors duration-300"
          : "min-h-screen w-full bg-[#faf7f2] text-neutral-900 transition-colors duration-300"
      }
    >
      <div className="relative min-h-screen w-full flex items-center justify-center px-6 py-16">
        {/* Theme toggle */}
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          aria-label="Toggle dark mode"
          className={
            dark
              ? "absolute top-5 right-5 md:top-8 md:right-8 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-100 transition hover:-translate-y-0.5 hover:bg-neutral-800"
              : "absolute top-5 right-5 md:top-8 md:right-8 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 transition hover:-translate-y-0.5 hover:bg-neutral-50"
          }
        >
          {dark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M12 3a1 1 0 011 1v1a1 1 0 11-2 0V4a1 1 0 011-1zm0 15a5 5 0 100-10 5 5 0 000 10zm9-6a1 1 0 010 2h-1a1 1 0 110-2h1zM4 12a1 1 0 010 2H3a1 1 0 110-2h1zm14.95-6.95a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM6.464 17.536a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM19.243 19.243a1 1 0 01-1.414 0l-.707-.707a1 1 0 111.414-1.414l.707.707a1 1 0 010 1.414zM6.464 6.464a1 1 0 01-1.414 0l-.707-.707A1 1 0 015.757 4.343l.707.707a1 1 0 010 1.414zM12 20a1 1 0 011 1v0a1 1 0 11-2 0v0a1 1 0 011-1z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M21.752 15.002A9.718 9.718 0 0118 15.5c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.598.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          )}
        </button>

        <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-14 max-w-3xl w-full">
          {/* Avatar with glow */}
          <div className="relative shrink-0">
            <div
              className={
                dark
                  ? "absolute inset-0 -z-10 rounded-full bg-purple-600/40 blur-3xl scale-125"
                  : "absolute inset-0 -z-10 rounded-full bg-purple-400/40 blur-3xl scale-125"
              }
            />
            <img
              src="/avatar.jpg"
              alt="Alberto"
              className={
                dark
                  ? "h-36 w-36 md:h-56 md:w-56 rounded-full object-cover border-4 border-neutral-800 shadow-xl"
                  : "h-36 w-36 md:h-56 md:w-56 rounded-full object-cover border-4 border-white shadow-xl"
              }
            />
          </div>

          {/* Text + links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <h1 className="font-sans font-bold tracking-tight rounded-lg text-4xl md:text-6xl">
              hi, i&apos;m Alberto
            </h1>

            <p
              className={
                dark
                  ? "font-mono text-sm md:text-base text-neutral-400 max-w-md leading-relaxed"
                  : "font-mono text-sm md:text-base text-neutral-500 max-w-md leading-relaxed"
              }
            >
              Use AI, don&apos;t be a bot. I help talented professionals adapt
              to the AI era using their beatiful humanity as competitive
              advantage.
            </p>

            <div className="flex items-center gap-3 mt-2">
              {/* Email */}
              <a
                href="mailto:alberto.chierici@nyu.edu"
                aria-label="Email"
                className={
                  dark
                    ? "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 text-neutral-200 transition duration-200 hover:-translate-y-1 hover:border-purple-400 hover:text-purple-400"
                    : "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition duration-200 hover:-translate-y-1 hover:border-purple-500 hover:text-purple-600"
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/albertochierici/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={
                  dark
                    ? "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 text-neutral-200 transition duration-200 hover:-translate-y-1 hover:border-purple-400 hover:text-purple-400"
                    : "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition duration-200 hover:-translate-y-1 hover:border-purple-500 hover:text-purple-600"
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.24h4V23h-4V8.24zM8.24 8.24h3.83v2.01h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.66 1.8-2.66 3.65V23h-4V8.24z" />
                </svg>
              </a>

              {/* Substack */}
              <a
                href="https://substack.com/@albertochierici?utm_source=user-menu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Substack"
                className={
                  dark
                    ? "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 text-neutral-200 transition duration-200 hover:-translate-y-1 hover:border-purple-400 hover:text-purple-400"
                    : "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition duration-200 hover:-translate-y-1 hover:border-purple-500 hover:text-purple-600"
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 17.995 22.54 24V10.812H1.46zM22.539 1H1.46v2.836h21.08V1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

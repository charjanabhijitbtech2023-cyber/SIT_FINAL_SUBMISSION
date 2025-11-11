import React from "react";
import Navbar from "../components/Navbar";
import { singers } from "../data/musicData";

const Artists = () => {
  const handlePlay = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-slate-900 text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pb-16 pt-28 space-y-10">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-300">Singer Library</p>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            Explore iconic voices & their unforgettable top 10 tracks.
          </h1>
          <p className="max-w-3xl text-white/70">
            Each artist page is a mini-biography with quick access to their most beloved performances. Tap any track to launch the
            original recording instantly on YouTube and keep the nostalgia flowing.
          </p>
        </header>

        <section className="space-y-10">
          {singers.map((artist) => (
            <article
              key={artist.name}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/3 to-white/5 p-8 shadow-lg shadow-black/40"
            >
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),_transparent_55%)]" />
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="pointer-events-none absolute right-0 top-0 h-full w-1/2 object-cover opacity-10 mix-blend-screen"
                />
              </div>

              <div className="relative grid gap-8 lg:grid-cols-[320px,1fr]">
                <div className="space-y-5">
                  <p className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-emerald-300">
                    {artist.era}
                  </p>
                  <h2 className="text-3xl font-semibold">{artist.name}</h2>
                  <p className="text-sm text-white/70">{artist.description}</p>
                  <div className="rounded-3xl border border-white/10 bg-black/30 p-5 text-sm text-white/70">
                    <p className="font-semibold text-emerald-200">Recommendation Tip</p>
                    <p>
                      Start with the first three tracks to relive the signature sound, then queue the rest for a complete journey
                      across their filmography.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <header className="flex items-center justify-between text-sm uppercase tracking-[0.35em] text-white/40">
                    <span>Top 10 Songs</span>
                    <span>Tap to Play ↗</span>
                  </header>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {artist.songs.map((song, index) => (
                      <li key={`${artist.name}-${song.title}`}>
                        <button
                          onClick={() => handlePlay(song.link)}
                          className="group flex h-full w-full flex-col justify-between gap-2 rounded-3xl border border-white/10 bg-black/40 p-4 text-left transition hover:border-emerald-400/60 hover:bg-black/60"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-semibold text-emerald-300">#{index + 1}</span>
                            <span className="ml-auto text-xs text-white/50">{song.film}</span>
                          </div>
                          <p className="text-base font-semibold text-white/90 group-hover:text-emerald-200">{song.title}</p>
                          <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 group-hover:text-white/70">
                            Play now
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Artists;

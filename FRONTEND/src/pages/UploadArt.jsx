import React from "react";
import Navbar from "../components/Navbar";
import { moods, singers } from "../data/musicData";

const Moods = () => {
  const extendedMoods = moods;

  const recommendedCombos = extendedMoods.map((mood) => {
    const relatedSinger =
      singers.find((artist) =>
        artist.songs.some((song) =>
          mood.songs.some((moodSong) => moodSong.title === song.title)
        )
      ) ?? null;

    return {
      mood: mood.name,
      singer: relatedSinger?.name ?? "Curated Mix",
      highlight: mood.songs[0],
    };
  });

  const handlePlay = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-slate-950 text-white">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 space-y-12">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-300">Mood Engine</p>
          <h1 className="text-4xl font-semibold md:text-5xl">
            Switch vibes instantly with 7 hand-crafted mood soundtracks.
          </h1>
          <p className="max-w-3xl text-white/70">
            Pick how you feel—or how you want to feel—and RaagaStream launches the perfect blend of singers and songs. Each mood
            pack blends legends across eras so every click opens a focused YouTube listening session.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          {extendedMoods.map((mood) => (
            <article
              key={mood.name}
              className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${mood.gradient} p-7 shadow-lg shadow-black/40`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_55%)]" />
              <div className="relative space-y-5">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{mood.icon}</span>
                  <div>
                    <h2 className="text-2xl font-semibold">{mood.name}</h2>
                    <p className="text-sm text-white/70">{mood.description}</p>
                  </div>
                </div>

                <ul className="space-y-3 text-sm">
                  {mood.songs.map((song, idx) => (
                    <li key={`${mood.name}-${song.title}`}>
                      <button
                        onClick={() => handlePlay(song.link)}
                        className="group flex w-full items-center justify-between gap-3 rounded-3xl border border-white/10 bg-black/30 px-4 py-3 text-left transition hover:border-white/30 hover:bg-black/50"
                      >
                        <div>
                          <p className="text-base font-semibold text-white/90 group-hover:text-white">
                            {idx + 1}. {song.title}
                          </p>
                          <p className="text-xs uppercase tracking-widest text-white/50">{song.singer}</p>
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50 group-hover:text-emerald-200">
                          Play
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-emerald-300">Singer x Mood</p>
              <h2 className="text-3xl font-semibold">Signature combinations to try first</h2>
            </div>
            <p className="max-w-2xl text-sm text-white/60">
              These pairings highlight how a singer’s signature tone elevates a particular feeling. Use them as starting points
              before you dive into your own custom mix.
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recommendedCombos.map((combo) => (
              <div
                key={`${combo.mood}-${combo.singer}`}
                className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-black/40 p-5"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">{combo.mood}</p>
                <h3 className="text-xl font-semibold text-white">{combo.singer}</h3>
                <button
                  onClick={() => handlePlay(combo.highlight.link)}
                  className="group flex items-center justify-between rounded-3xl bg-emerald-500/20 px-4 py-3 text-left text-sm text-emerald-100 transition hover:bg-emerald-500/35"
                >
                  <div>
                    <p className="font-semibold">{combo.highlight.title}</p>
                    <p className="text-xs text-emerald-200">Start listening now</p>
                  </div>
                  <span className="text-lg transition group-hover:translate-x-1">↗</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Moods;

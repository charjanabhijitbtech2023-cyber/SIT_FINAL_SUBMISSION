import React, { useMemo } from "react";
import Navbar from "../components/Navbar";
import { singers, moods } from "../data/musicData";

const Discover = () => {
  const duetMoments = useMemo(() => {
    const pairs = [
      {
        title: "Romantic Duets",
        description: "Timeless chemistry between voices that made Bollywood romance unforgettable.",
        songs: [
          { title: "Suraj Hua Maddham", singers: ["Sonu Nigam", "Alka Yagnik"], link: "https://www.youtube.com/watch?v=8ss7hSHW_h8" },
          { title: "Pehla Nasha", singers: ["Udit Narayan", "Sadhana Sargam"], link: "https://www.youtube.com/watch?v=-zC1oZtBCC4" },
          { title: "Saathiya Tune Kya Kiya", singers: ["Sadhana Sargam", "Kumar Sanu"], link: "https://www.youtube.com/watch?v=ngd-1ZHbJMU" },
        ],
      },
      {
        title: "Festival Favourites",
        description: "Celebrate togetherness with high-spirited tracks perfect for sangeet & festivities.",
        songs: [
          { title: "Bole Chudiyan", singers: ["Kavita Krishnamurthy", "Sonu Nigam"], link: "https://www.youtube.com/watch?v=luAJGLqX0qY" },
          { title: "Mehndi Laga Ke Rakhna", singers: ["Udit Narayan", "Lata Mangeshkar"], link: "https://www.youtube.com/watch?v=3iFQ1kwrS4g" },
          { title: "Dola Re Dola", singers: ["Kavita Krishnamurthy", "Alka Yagnik"], link: "https://www.youtube.com/watch?v=MBCApAr4J4Y" },
        ],
      },
      {
        title: "Soul Soothe Set",
        description: "Slow down, breathe, and let these mellow gems wrap you in warmth.",
        songs: [
          { title: "Abhi Mujh Mein Kahin", singers: ["Sonu Nigam"], link: "https://www.youtube.com/watch?v=UQeDG-95QmA" },
          { title: "Ek Pyar Ka Nagma Hai", singers: ["Lata Mangeshkar"], link: "https://www.youtube.com/watch?v=JY8Q0m_CRGs" },
          { title: "Mera Kuchh Saamaan", singers: ["Asha Bhoshle"], link: "https://www.youtube.com/watch?v=1ioIPUIX9Vc" },
        ],
      },
    ];
    return pairs;
  }, []);

  const legacyTimeline = useMemo(
    () => [
      {
        decade: "1960s & 70s",
        highlight: "Golden age classics led by Lata Mangeshkar, Asha Bhoshle, and Kishore Kumar.",
        singerNames: ["Lata Mangeshkar", "Asha Bhoshle", "Kishore Kumar"],
      },
      {
        decade: "1980s",
        highlight: "Anuradha Paudwal ushers in devotional and romantic blockbusters.",
        singerNames: ["Anuradha Paudwal"],
      },
      {
        decade: "1990s",
        highlight: "The era of Alka Yagnik, Udit Narayan, Kumar Sanu dominating cassettes and radio.",
        singerNames: ["Alka Yagnik", "Udit Narayan", "Kumar Sanu"],
      },
      {
        decade: "2000s & Beyond",
        highlight: "Sonu Nigam, Kavita Krishnamurthy, and Sadhana Sargam blend modern soundscapes.",
        singerNames: ["Sonu Nigam", "Kavita Krishnamurthy", "Sadhana Sargam"],
      },
    ],
    []
  );

  const singerMap = useMemo(() => {
    const map = new Map();
    singers.forEach((artist) => map.set(artist.name, artist));
    return map;
  }, []);

  const openLink = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-16 pt-28 space-y-12">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-300">Discover Dashboard</p>
          <h1 className="text-4xl font-semibold md:text-5xl">
            Jump into curated journeys, timelines, and duet mixtapes.
          </h1>
          <p className="max-w-3xl text-white/70">
            Not sure where to start? Follow these guided pathways blending moods, decades, and legendary collaborations. Each tile
            opens songs in a new tab so your listening never stops.
          </p>
        </header>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Timeline</p>
              <h2 className="text-3xl font-semibold">Legacy of Indian Playback</h2>
            </div>
            <p className="max-w-2xl text-sm text-white/60">
              Walk across decades and sample signature voices from each era. Perfect to understand how trends evolved while key
              artists stayed timeless.
            </p>
          </header>

          <div className="grid gap-5 md:grid-cols-2">
            {legacyTimeline.map((entry) => (
              <article key={entry.decade} className="rounded-3xl border border-white/10 bg-black/40 p-6 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-white/50">{entry.decade}</p>
                  <h3 className="text-xl font-semibold text-white">{entry.highlight}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.singerNames.map((name) => (
                    <button
                      key={`${entry.decade}-${name}`}
                      onClick={() => openLink(singerMap.get(name)?.songs[0]?.link ?? "https://www.youtube.com")}
                      className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-emerald-400 hover:text-emerald-200"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Mood Boards</p>
              <h2 className="text-3xl font-semibold">Extend your listening</h2>
            </div>
            <p className="max-w-2xl text-sm text-white/60">
              Try these next-level transitions. Start with one mood, slide into another seamlessly, and keep exploring without
              thinking twice about what to play.
            </p>
          </header>

          <div className="grid gap-5 lg:grid-cols-3">
            {moods.map((mood) => (
              <article
                key={mood.name}
                className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${mood.gradient} p-6`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.22),_transparent_65%)]" />
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{mood.icon}</span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Mood</p>
                      <h3 className="text-xl font-semibold text-white">{mood.name}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-white/70">{mood.description}</p>
                  <button
                    onClick={() => openLink(mood.songs[0].link)}
                    className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white/80 transition hover:border-emerald-400 hover:text-emerald-200"
                  >
                    Play first track ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Duet Moments</p>
              <h2 className="text-3xl font-semibold">Curated mini-mixtapes</h2>
            </div>
            <p className="max-w-2xl text-sm text-white/60">
              Short bursts of three tracks each, perfect when you want variety without losing the mood. Tap to open in a new tab
              and keep listening.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            {duetMoments.map((set) => (
              <article key={set.title} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/40 p-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">{set.title}</h3>
                  <p className="text-sm text-white/60">{set.description}</p>
                </div>
                <ul className="space-y-3 text-sm">
                  {set.songs.map((song) => (
                    <li key={song.title}>
                      <button
                        onClick={() => openLink(song.link)}
                        className="group flex w-full items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-emerald-300 hover:bg-white/10"
                      >
                        <div>
                          <p className="font-semibold text-white group-hover:text-emerald-200">{song.title}</p>
                          <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                            {song.singers.join(" • ")}
                          </p>
                        </div>
                        <span className="text-lg text-white/50 group-hover:text-emerald-200">↗</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Discover;


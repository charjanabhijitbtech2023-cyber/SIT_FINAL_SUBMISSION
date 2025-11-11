import React, { useMemo } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { singers, moods } from "../data/musicData";

const primaryPalette = ["from-emerald-500/30 to-cyan-500/20", "from-purple-500/30 to-indigo-500/20", "from-amber-500/30 to-orange-500/20"];

const Home = () => {
  const { user } = useAuth();

  const featuredSingers = useMemo(() => singers.slice(0, 4), []);
  const curatedMoments = useMemo(() => moods.slice(0, 3), []);

  const openSong = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-emerald-900 text-white">
      <Navbar />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-16 pt-28">
        <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
          <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),_transparent_60%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-2xl font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() ?? "R"}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/60">Profile</p>
                  <h2 className="text-2xl font-semibold leading-tight">{user?.name ?? "Raaga Explorer"}</h2>
                </div>
              </div>
              <p className="text-sm text-white/70">
                Dive into a tailored soundscape curated from iconic Indian playback legends. Explore singers, moods and playlists
                that resonate with how you feel right now.
              </p>
              <div className="rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 p-4 text-sm text-emerald-100">
                <p className="font-semibold text-emerald-200">Listening Streak</p>
                <p className="text-white/80">
                  Keep listening for 3 more songs to unlock <span className="text-emerald-300">Friday Vibes</span> mood mix.
                </p>
              </div>
            </div>
          </aside>

          <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-black/50 via-gray-900/60 to-emerald-900/40 p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.25),_transparent_55%)]" />
            <div className="relative space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Personalised Hub</p>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                Rediscover India’s legendary voices with playlists built around your mood.
              </h1>
              <p className="max-w-2xl text-lg text-white/70">
                RaagaStream blends singer-driven libraries, mood-based curation, and your listening patterns to make sure every
                session flows effortlessly—from calm devotional mornings to midnight retro sing-alongs.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/artists"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500/90 px-5 py-3 text-sm font-semibold shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
                >
                  Explore Singers
                  <span>→</span>
                </a>
                <a
                  href="/moods"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-emerald-400 hover:text-emerald-200"
                >
                  Match My Mood
                </a>
              </div>
            </div>
          </section>
        </div>

        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-emerald-300">Singer Spotlight</p>
              <h2 className="text-3xl font-semibold">Featured Playback Legends</h2>
            </div>
            <a href="/artists" className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">
              View all singers →
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredSingers.map((artist, index) => (
              <div
                key={artist.name}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${primaryPalette[index % primaryPalette.length]} p-6`}
              >
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 via-black/60 to-transparent" />
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-30 transition group-hover:scale-105 group-hover:opacity-40"
                />
                <div className="relative space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-white/60">{artist.era}</p>
                    <h3 className="text-2xl font-semibold">{artist.name}</h3>
                  </div>
                  <p
                    className="text-sm text-white/70"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {artist.description}
                  </p>
                  <div className="space-y-3">
                    {artist.songs.slice(0, 3).map((song) => (
                      <button
                        key={song.title}
                        onClick={() => openSong(song.link)}
                        className="flex w-full items-center justify-between rounded-2xl bg-black/30 px-4 py-3 text-left text-sm text-white/80 transition hover:bg-black/50"
                      >
                        <span className="font-medium">{song.title}</span>
                        <span className="text-xs uppercase tracking-wider text-emerald-300">Play</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-emerald-300">Mood Mixer</p>
              <h2 className="text-3xl font-semibold">Curated For How You Feel</h2>
            </div>
            <a href="/moods" className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">
              See all moods →
            </a>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {curatedMoments.map((mood) => (
              <div
                key={mood.name}
                className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${mood.gradient} p-6`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]" />
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{mood.icon}</span>
                    <div>
                      <h3 className="text-2xl font-semibold">{mood.name}</h3>
                      <p className="text-sm text-white/70">{mood.description}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {mood.songs.map((song) => (
                      <button
                        key={`${mood.name}-${song.title}`}
                        onClick={() => openSong(song.link)}
                        className="flex w-full items-center justify-between rounded-2xl bg-black/30 px-4 py-3 text-left text-sm text-white/80 transition hover:bg-black/50"
                      >
                        <div>
                          <p className="font-medium">{song.title}</p>
                          <p className="text-xs text-white/60">{song.singer}</p>
                        </div>
                        <span className="text-xs uppercase tracking-wider text-white/70">Play</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

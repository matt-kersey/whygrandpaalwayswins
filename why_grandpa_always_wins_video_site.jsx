import { useEffect } from "react";

// --- Simple data you can edit ---
const CHANNEL = {
  title: "Why Grandpa Always Wins",
  tagline: "Because love, laughter, and lessons always come first.",
  cta: "Watch the latest wins",
  socials: [
    { label: "YouTube", href: "https://youtube.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
};

// Replace these with your real video URLs/IDs
const videos = [
  {
    type: "youtube",
    id: "dQw4w9WgXcQ", // <- replace with your YouTube video ID
    title: "Grandpa vs. Grandkids: Dance-Off",
    description: "He says it's experience. We say it's magic.",
  },
  {
    type: "youtube",
    id: "ysz5S6PUM-U",
    title: "Snack-Time Speedrun",
    description: "Grandpa is undefeated at snacks and smiles.",
  },
  {
    type: "tiktok",
    url: "https://www.tiktok.com/@scout2015/video/6718335390845095173", // example; swap with yours
    title: "Hide-and-Seek Champion",
    description: "He hides where only grandpas fit.",
  },
  {
    type: "instagram",
    url: "https://www.instagram.com/reel/CwCk2m5uWmO/", // example; swap with your reel URL
    title: "Grandpa's Rule #1",
    description: "Make every moment a win.",
  },
];

export default function App() {
  // Load TikTok / Instagram embed scripts on mount
  useEffect(() => {
    // TikTok
    const tiktok = document.createElement("script");
    tiktok.src = "https://www.tiktok.com/embed.js";
    tiktok.async = true;
    document.body.appendChild(tiktok);

    // Instagram
    const ig = document.createElement("script");
    ig.src = "https://www.instagram.com/embed.js";
    ig.async = true;
    document.body.appendChild(ig);

    return () => {
      document.body.removeChild(tiktok);
      document.body.removeChild(ig);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-amber-50 text-slate-800">
      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
            {CHANNEL.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-700">
            The secret’s out… here’s why Grandpa always wins: he makes every moment a win.
            It’s those moments that make kids run to Grandpa first.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#videos"
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 font-semibold shadow-sm hover:bg-amber-300 transition"
            >
              🎬 {CHANNEL.cta}
            </a>
            <div className="flex flex-wrap gap-3">
              {CHANNEL.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  className="rounded-2xl border px-4 py-2 text-sm font-medium hover:bg-white/70"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ABOUT STRIP */}
      <section className="bg-sky-50/80 border-y">
        <div className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Why Grandpa Always Wins</h2>
            <p className="mt-3 leading-relaxed">
              Why Grandpa Always Wins celebrates the magical bond between grandkids and their grandpa.
              It’s not just about the fun—it’s about the giggles, hugs, and memories that make Grandpa everyone’s favorite.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="font-semibold">Submit a video idea</p>
            <p className="text-sm mt-1 text-slate-600">Email us a link to your Reel/TikTok/Short:</p>
            <a
              className="mt-3 inline-block rounded-xl bg-slate-900 px-4 py-2 text-white text-sm hover:bg-slate-700"
              href="mailto:hello@whygrandpaalwayswins.com?subject=Video%20Idea&body=Paste%20your%20link%20here"
            >
              ✉️ hello@whygrandpaalwayswins.com
            </a>
          </div>
        </div>
      </section>

      {/* VIDEO GRID */}
      <section id="videos" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between mb-6">
          <h3 className="text-2xl md:text-3xl font-bold">Latest Videos</h3>
          <p className="text-sm text-slate-600">New clips every week • TikTok • Instagram • YouTube Shorts</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((v, i) => (
            <VideoCard key={i} v={v} />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white/70">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-600 flex flex-wrap items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Why Grandpa Always Wins</p>
          <p>
            Made with ❤️ for family fun. Follow us on {CHANNEL.socials.map((s) => s.label).join(", ")}
          </p>
        </div>
      </footer>
    </div>
  );
}

function VideoCard({ v }) {
  return (
    <article className="rounded-2xl bg-white shadow-sm overflow-hidden ring-1 ring-slate-200">
      <div className="aspect-video bg-slate-100">
        {v.type === "youtube" && (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${v.id}`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
        {v.type === "tiktok" && (
          <blockquote className="tiktok-embed" cite={v.url} data-video-id="" style={{ width: "100%", height: "100%" }}>
            <section>Loading TikTok…</section>
          </blockquote>
        )}
        {v.type === "instagram" && (
          <blockquote className="instagram-media" data-instgrm-permalink={v.url} data-instgrm-version="14" style={{ width: "100%", height: "100%", background: "#fafafa" }}>
            <a href={v.url} target="_blank" rel="noreferrer">View on Instagram</a>
          </blockquote>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-slate-900">{v.title}</h4>
        <p className="mt-1 text-sm text-slate-600">{v.description}</p>
      </div>
    </article>
  );
}

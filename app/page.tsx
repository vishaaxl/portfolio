import Image from "next/image";

type Project = {
  title: string;
  href: string;
  category: string;
  year: string;
  summary: string;
  image: string;
  highlights: string[];
  accent: string;
  gallery: Array<{
    label: string;
    accent: string;
  }>;
};

const projects: Project[] = [
  {
    title: "Neelgiri Woodcrafts",
    href: "https://neelgiriwoodcrafts.co.in/",
    category: "Brand + storefront",
    year: "2024",
    summary:
      "A clean brochure site for Neelgiri Laminates, built to present products clearly and support a stronger brand presence.",
    image: "/neelgiri.png",
    highlights: [
      "Simple, clear product pages",
      "Visuals that support the brand",
      "A calm order for browsing",
    ],
    accent: "from-stone-700 via-stone-500 to-stone-400",
    gallery: [
      { label: "Craft", accent: "from-amber-200 via-stone-200 to-stone-300" },
      { label: "Collection", accent: "from-stone-800 via-stone-700 to-stone-500" },
      { label: "Tone", accent: "from-emerald-100 via-stone-100 to-stone-200" },
    ],
  },
  {
    title: "Rehome Doors",
    href: "https://rehomedoors.com/",
    category: "Business website",
    year: "2024",
    summary:
      "A practical website for a Lucknow door brand, designed to feel stable, readable, and easy to browse.",
    image: "/rehome.png",
    highlights: [
      "Straightforward page structure",
      "Visible product sections",
      "Focused visual style",
    ],
    accent: "from-stone-600 via-stone-500 to-stone-400",
    gallery: [
      { label: "Offer", accent: "from-stone-800 via-stone-700 to-stone-500" },
      { label: "Detail", accent: "from-stone-300 via-stone-200 to-stone-100" },
      { label: "Trust", accent: "from-stone-700 via-stone-600 to-stone-400" },
    ],
  },
  {
    title: "Miri Piri Sewa Society",
    href: "https://miripirisewasociety.in/",
    category: "Community + mission",
    year: "2025",
    summary:
      "A mission-first site for Miri Piri Sewa Society, created to show the organization’s work clearly and make it easy for visitors to learn more.",
    image: "/sewa.png",
    highlights: [
      "Easy-to-scan pages",
      "Clear sections for visitors",
      "A warm, readable look",
    ],
    accent: "from-stone-700 via-stone-600 to-stone-400",
    gallery: [
      { label: "Mission", accent: "from-stone-800 via-stone-700 to-stone-500" },
      { label: "Community", accent: "from-stone-300 via-stone-200 to-stone-100" },
      { label: "Impact", accent: "from-stone-600 via-stone-500 to-stone-400" },
    ],
  },
  {
    title: "Wild Caribou",
    href: "https://wildcaribou.in/",
    category: "Editorial launch",
    year: "2025",
    summary:
      "A leather goods website with Shopify product pages and editorial storytelling, designed to highlight craftsmanship and product quality.",
    image: "/malibou.png",
    highlights: [
      "Strong visual hierarchy",
      "Subtle, polished transitions",
      "Balanced layout and spacing",
    ],
    accent: "from-stone-600 via-stone-500 to-stone-400",
    gallery: [
      { label: "Visuals", accent: "from-stone-800 via-stone-700 to-stone-500" },
      { label: "Launch", accent: "from-stone-300 via-stone-200 to-stone-100" },
      { label: "Motion", accent: "from-stone-600 via-stone-500 to-stone-400" },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f2f4f7_0%,#eef1f5_100%)] text-slate-900">
      <main className="mx-auto flex max-w-6xl flex-col px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
        <section className="rounded-4xl border border-slate-200/70 bg-[#f8fafc] p-8 shadow-[0_14px_40px_rgba(15,23,42,0.08)] sm:p-10 lg:p-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-500">
            Selected work
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Quietly crafted websites for brands that value clarity, texture, and intent.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
            I build thoughtful digital experiences with a warm, understated feel—simple in structure, rich in atmosphere, and designed to feel considered from the first scroll.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-200/70 bg-[linear-gradient(135deg,#f4f7fb_0%,#eef4f8_100%)] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-500">
                Services
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                A simple, polished website that feels confident and easy to use.
              </h2>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            I keep the experience calm, the layout clear, and the message easy to scan so visitors can focus on what matters.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <h3 className="text-lg font-semibold text-slate-900">Design with clarity</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Clean layouts, readable type, and a calm visual rhythm that feels modern without noise.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <h3 className="text-lg font-semibold text-slate-900">Content that connects</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Plenty of breathing room, clear section cues, and subtle details that guide each visit.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <h3 className="text-lg font-semibold text-slate-900">Responsive and ready</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Every page adapts cleanly on phones, tablets, and desktops so your work always looks considered.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <h3 className="text-lg font-semibold text-slate-900">Focused on your story</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The site supports your brand voice and leaves room for your projects, not just decoration.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 xl:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.href}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} project`}
              className="group block overflow-hidden rounded-[1.6rem] border border-slate-200/70 bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1"
            >
              <div className={`relative overflow-hidden rounded-[1.1rem] bg-linear-to-br ${project.accent} p-4`}>
                <div className="relative h-56 w-full overflow-hidden rounded-[1.1rem]">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute left-4 top-4 rounded-full border border-white/60 bg-slate-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white">
                  {project.category}
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-[0.95rem] border border-white/35 bg-slate-950/70 p-3 text-white">
                  <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-stone-300">
                    <span>{project.year}</span>
                    <span>{project.title}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-3/4 rounded-full bg-white/70" />
                    <div className="h-2 w-2/3 rounded-full bg-white/40" />
                    <div className="h-2 w-1/2 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>

              <div className="mt-4 px-1 pb-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold text-stone-900">{project.title}</h2>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-500">
                      {project.category}
                    </p>
                  </div>
          
                </div>

                <p className="mt-3 text-sm text-stone-600">{project.summary}</p>

                <ul className="mt-4 space-y-2 text-sm text-stone-600">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-stone-900" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <span className="mt-5 inline-flex items-center text-sm font-semibold text-stone-900">
                  Visit the live site for full product details
                  <span className="ml-2">↗</span>
                </span>
              </div>
            </a>
          ))}
        </section>

        <footer className="mt-10 border-t border-amber-200/70 pt-6 text-sm text-stone-600">
          Open for thoughtful, considered work where the details matter.
        </footer>
      </main>
    </div>
  );
}

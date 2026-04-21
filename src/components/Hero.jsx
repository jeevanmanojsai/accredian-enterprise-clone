const metrics = [
  { value: "3.2x", label: "faster partner onboarding" },
  { value: "94%", label: "enterprise learner activation" },
  { value: "28 days", label: "average rollout timeline" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-slate-950 px-6 pb-20 pt-32 text-white sm:pt-36 lg:px-8 lg:pb-28"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.24),_transparent_30%),linear-gradient(135deg,#1d4ed8_0%,#7e22ce_48%,#db2777_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35),_transparent_55%)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-50 backdrop-blur">
          Enterprise learning infrastructure for high-growth teams
        </div>
        <h1 className="mt-8 max-w-5xl text-5xl font-extrabold leading-tight tracking-tight text-white drop-shadow-[0_8px_30px_rgba(15,23,42,0.6)] sm:text-6xl lg:text-7xl">
          Turn every employee, partner, and customer into a high-performing revenue engine.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-50/90 sm:text-xl">
          Launch premium cohort programs, certification journeys, and measurable learning
          workflows from one enterprise-ready command center.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#cta"
            className="inline-flex min-w-44 items-center justify-center rounded-full bg-white px-7 py-4 text-base font-semibold text-slate-950 shadow-2xl shadow-slate-950/20 transition hover:-translate-y-1 hover:bg-slate-100"
          >
            Book a live demo
          </a>
          <a
            href="#features"
            className="inline-flex min-w-44 items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 text-base font-semibold text-white transition hover:-translate-y-1 hover:bg-white/15"
          >
            Explore platform
          </a>
        </div>

        <div className="mt-16 grid w-full gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-3xl border border-white/20 bg-white/10 p-6 text-left shadow-xl shadow-slate-950/15 backdrop-blur"
            >
              <p className="text-3xl font-extrabold text-white">{metric.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-blue-100/90">
                {metric.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

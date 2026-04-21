const features = [
  {
    title: "Branded academies",
    description:
      "Design polished learning hubs for customers, employees, and channel partners with enterprise-grade governance.",
    icon: "◈",
  },
  {
    title: "Cohorts with accountability",
    description:
      "Coordinate guided pathways, office hours, nudges, and live milestones that keep learners moving forward.",
    icon: "◎",
  },
  {
    title: "Certification workflows",
    description:
      "Automate eligibility, assessments, and badge issuance to build trust across every program you launch.",
    icon: "✦",
  },
  {
    title: "Executive analytics",
    description:
      "See funnel performance, activation, completion, and retention signals in one reporting layer built for leadership.",
    icon: "▣",
  },
  {
    title: "Secure integrations",
    description:
      "Connect identity, CRM, webinar, and communication tools without sacrificing security or admin simplicity.",
    icon: "◇",
  },
  {
    title: "Revenue enablement",
    description:
      "Link learning outcomes to sales readiness, partner productivity, and customer expansion goals with precision.",
    icon: "✺",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
            Platform capabilities
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Premium workflows built for modern enterprise learning teams
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Every experience is designed to feel polished for learners and effortless for operators.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-xl border border-slate-200 bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 via-purple-700 to-pink-600 text-2xl text-white shadow-lg">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-2xl font-bold text-slate-950">{feature.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{feature.description}</p>
              <div className="mt-6 text-sm font-semibold text-blue-700">
                Enterprise-ready by default
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

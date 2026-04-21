const companies = [
  "Razorpay",
  "Freshworks",
  "Myntra",
  "Paytm",
  "Urban Company",
  "Tata Digital",
  "PhonePe",
  "NoBroker",
];

export default function Companies() {
  return (
    <section id="companies" className="bg-slate-50 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Trusted across high-growth teams
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Enterprise operators choose polished learning experiences that scale.
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {companies.map((company) => (
            <div
              key={company}
              className="rounded-full bg-gray-100 px-5 py-3 text-sm font-semibold tracking-wide text-slate-700 shadow-sm ring-1 ring-slate-200"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

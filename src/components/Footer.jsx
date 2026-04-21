const footerLinks = [
  { href: "#features", label: "Platform" },
  { href: "#companies", label: "Customers" },
  { href: "#cta", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-lg font-extrabold text-slate-950">Accredian Enterprise</div>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Premium learning operations for onboarding, certification, and partner growth.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-sm font-medium text-slate-600">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-slate-950">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

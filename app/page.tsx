import Link from "next/link";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/clients", label: "Clients" },
  { href: "/jobs", label: "Jobs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/settings", label: "Settings" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">PressureWashTracker</span>
          <nav className="flex gap-5 text-sm text-slate-600" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-slate-900">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto min-h-screen max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Run your jobs with a tiny, durable app.
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Keep clients, jobs, and photos together. Built for small pressure washing crews that stopped needing spreadsheets.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/pricing" className="rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-sm">Start Free Trial</Link>
            <Link href="/dashboard" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-900">Open Demo</Link>
          </div>

          <section id="use-cases" className="mt-16">
            <h2 className="text-2xl font-semibold">Use cases</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Wire payments as ordered",
                "Validate state before save",
                "Run admin CSVs safely",
              ].map((item) => (
                <li key={item} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-sm font-medium">{item}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="demo" className="mt-16">
            <h2 className="text-2xl font-semibold">Demo</h2>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-600">Demo goes here. Kept light by default so founders can see the flow fast.</p>
            </div>
          </section>

          <section id="pricing" className="mt-16">
            <h2 className="text-2xl font-semibold">Pricing</h2>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-600">Pricing goes here.</p>
            </div>
          </section>

          <section id="docs" className="mt-16">
            <h2 className="text-2xl font-semibold">Docs</h2>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-600">Docs go here.</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

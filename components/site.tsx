import Link from "next/link";
import { ArrowRightIcon } from "@radix-ui/react-icons";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 border border-[#141918] bg-[#141918] px-5 py-3 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#202726]"
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#141918]"
    >
      {children}
      <ArrowRightIcon className="h-4 w-4" />
    </Link>
  );
}

export function Marker({ number }: { number: string }) {
  return (
    <div className="mb-8 flex items-center gap-6 text-[#2a807b]">
      <span className="text-5xl tracking-[-0.05em]">{number}</span>
      <div className="h-px w-16 bg-[#7fa8a5]" />
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-[#ddd5ca] px-10 py-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-[2rem] tracking-[-0.06em]">
          sagittal.health
        </Link>
        <nav className="hidden items-center gap-10 text-sm text-[#232b2a] md:flex">
          <Link href="/platform">Plataforma</Link>
          <Link href="/about">Sobre</Link>
          <Link href="/docs">Docs</Link>
        </nav>
        <PrimaryButton href="/contact">Pedir acesso</PrimaryButton>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const groups = [
    ["Plataforma", "/platform"],
    ["Integrações", "/integrations"],
    ["Segurança", "/security"],
    ["Sobre", "/about"],
    ["Docs", "/docs"],
    ["Contato", "/contact"],
  ];
  return (
    <footer className="border-t border-[#e2dad0] px-10 py-12">
      <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="text-[2rem] tracking-[-0.06em]">sagittal.health</p>
          <p className="mt-1 text-sm uppercase tracking-[0.22em] text-[#697572]">
            by laudos.ai
          </p>
        </div>
        <div className="grid gap-3 text-sm text-[#4f5c5a]">
          {groups.slice(0, 5).map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="grid gap-3 text-sm text-[#4f5c5a]">
          <Link href="/contact">Contato</Link>
          <a href="mailto:enterprise@laudos.ai">enterprise@laudos.ai</a>
          <a href="https://laudos.ai" target="_blank" rel="noreferrer">
            laudos.ai
          </a>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2dad0] pt-6 text-xs uppercase tracking-[0.2em] text-[#7d8a87]">
        <span>© 2026 sagittal.health. Todos os direitos reservados.</span>
        <div className="flex gap-6">
          <Link href="/privacy">Privacidade</Link>
          <Link href="/terms">Termos</Link>
        </div>
      </div>
    </footer>
  );
}

export function StandardPage({
  eyebrow,
  title,
  lede,
  sections,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  sections: Array<{ title: string; body: string; bullets?: string[] }>;
}) {
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-4">
      <div className="overflow-hidden border border-[#dbd2c8] bg-[#faf7f1] shadow-[0_20px_60px_rgba(14,19,20,0.06)]">
        <SiteHeader />
        <section className="grid gap-10 border-b border-[#e7dfd4] px-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#2a807b]">
              {eyebrow}
            </p>
            <h1 className="mt-8 max-w-xl text-[4.5rem] leading-[0.9] tracking-[-0.08em] text-[#141918]">
              {title}
            </h1>
          </div>
          <p className="max-w-[34rem] self-end text-lg leading-9 text-[#566562]">{lede}</p>
        </section>
        <div className="px-10 py-4">
          {sections.map((section, index) => (
            <section
              key={section.title}
              className={cx(
                "grid gap-10 border-b border-[#e7dfd4] py-14",
                "lg:grid-cols-[0.75fr_1.25fr]",
              )}
            >
              <div>
                <Marker number={`0${index + 1}`} />
                <h2 className="max-w-sm text-[3rem] leading-[0.95] tracking-[-0.06em] text-[#141918]">
                  {section.title}
                </h2>
              </div>
              <div>
                <p className="max-w-[38rem] text-base leading-8 text-[#566562]">
                  {section.body}
                </p>
                {section.bullets ? (
                  <ul className="mt-6 space-y-3 text-sm leading-7 text-[#53625f]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
        <SiteFooter />
      </div>
    </main>
  );
}

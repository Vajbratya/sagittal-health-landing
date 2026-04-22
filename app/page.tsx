import Link from "next/link";
import { ArrowRightIcon } from "@radix-ui/react-icons";

import {
  ArchitectureVisual,
  BulletList,
  CollaborationVisual,
  CtaVisual,
  EvidenceVisual,
  FooterSignals,
  HeroVisual,
  IntegrationVisual,
  QuoteVisual,
  StudyVisual,
  WorklistVisual,
} from "@/components/landing-visuals";
import { Marker, PrimaryButton, SecondaryLink, SiteFooter, SiteHeader, cx } from "@/components/site";

function Slice({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="overflow-hidden border border-[#dbd2c8] bg-[#faf7f1] shadow-[0_20px_60px_rgba(14,19,20,0.06)]">
        {children}
      </div>
    </div>
  );
}

function SliceSection({
  number,
  title,
  description,
  cta,
  children,
}: {
  number: string;
  title: string;
  description: string;
  cta?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-8 border-t border-[#e7dfd4] px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[0.88fr_1.12fr]">
      <div>
        <Marker number={number} />
        <h2 className="max-w-sm text-[2.6rem] leading-[0.95] tracking-[-0.06em] text-[#141918] md:text-[3.2rem]">
          {title}
        </h2>
        <p className="mt-6 max-w-[26rem] text-base leading-8 text-[#566562]">{description}</p>
        {cta ? (
          <p className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#202726]">
            {cta}
            <ArrowRightIcon className="h-4 w-4" />
          </p>
        ) : null}
      </div>
      <div>{children}</div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-[100dvh] bg-[#f3efe8] px-4 py-4 text-[#141918] md:px-6">
      <div className="mx-auto max-w-[1760px]">
        <div className="grid gap-4 lg:grid-cols-2">
          <Slice>
            <SiteHeader />
            <div className="px-6 pt-6 md:px-10 md:pt-8">
              <section className="grid items-center gap-8 py-10 md:py-12 lg:grid-cols-[0.84fr_1.16fr]">
                <div className="max-w-md">
                  <p className="mb-8 text-[11px] uppercase tracking-[0.28em] text-[#2a807b]">
                    Uma nova lente para a radiologia
                  </p>
                  <h1 className="text-[3.4rem] leading-[0.9] tracking-[-0.08em] text-[#141918] md:text-[4.9rem]">
                    O sistema operacional para a imagem médica.
                  </h1>
                  <p className="mt-8 text-[1.1rem] leading-8 text-[#556360]">
                    Unifique fluxo, acelere o trabalho e eleve o cuidado em uma única plataforma inteligente.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <PrimaryButton href="/contact">Pedir acesso</PrimaryButton>
                    <SecondaryLink href="/platform">Explorar a plataforma</SecondaryLink>
                  </div>
                </div>
                <HeroVisual className="mx-auto max-w-[26rem]" />
              </section>
              <div className="mb-8 border-t border-[#ddd5ca] pt-8">
                <p className="text-xs uppercase tracking-[0.26em] text-[#232b2a]">by laudos.ai</p>
              </div>
            </div>
            <SliceSection
              number="01"
              title="Feito para a sua rotina."
              description="A sagittal.health centraliza imagem, operação e remove atrito em toda a jornada."
            >
              <div className="space-y-8">
                <StudyVisual className="mx-auto max-w-[26rem]" />
                <BulletList
                  items={[
                    "Capte de qualquer origem",
                    "Orquestre com inteligência",
                    "Entregue com clareza",
                  ]}
                />
              </div>
            </SliceSection>
            <SliceSection
              number="02"
              title="Fluxos inteligentes."
              description="Da aquisição ao laudo, a sagittal.health simplifica cada etapa com contexto, automação e colaboração clínica em tempo real."
              cta="Conhecer fluxos"
            >
              <WorklistVisual className="mx-auto max-w-[26rem]" />
            </SliceSection>
            <div className="border-t border-[#e7dfd4] px-6 py-6 md:px-10 md:py-7">
              <div className="flex items-center justify-between border-y border-[#e7dfd4] py-5 text-[10px] uppercase tracking-[0.24em] text-[#6f7d7a]">
                <span>Desenhado com radiologistas. Construído com IA. Operado pela laudos.ai.</span>
                <span>x</span>
              </div>
            </div>
            <SliceSection
              number="03"
              title="Integrações sem fricção."
              description="Conecte as ferramentas e sistemas em que você já confia. Base aberta para um ecossistema realmente integrado."
              cta="Ver integrações"
            >
              <IntegrationVisual className="mx-auto max-w-[26rem]" />
            </SliceSection>
            <SliceSection
              number="04"
              title="Nível enterprise por princípio."
              description="Segurança, privacidade e conformidade não entram depois. Elas já nascem na arquitetura."
              cta="Visão de segurança"
            >
              <div className="space-y-8">
                <ArchitectureVisual className="mx-auto max-w-[26rem]" />
                <BulletList
                  items={[
                    "Compatível com LGPD e HIPAA",
                    "Criptografia ponta a ponta",
                    "Trilhas de auditoria e controle de acesso",
                    "Implantação no seu ambiente",
                  ]}
                />
              </div>
            </SliceSection>
          </Slice>
          <Slice className="lg:pt-[6.2rem]">
            <SliceSection
              number="05"
              title="Colabore sem barreiras."
              description="Compartilhe estudos, anotações e insights com segurança entre times e organizações."
              cta="Ver como funciona"
            >
              <CollaborationVisual className="mx-auto max-w-[26rem]" />
            </SliceSection>
            <SliceSection
              number="06"
              title="Evidência que move a operação."
              description="Construído sobre dados reais e parceria clínica para gerar impacto mensurável."
              cta="Ver dados"
            >
              <div className="space-y-8">
                <EvidenceVisual className="mx-auto max-w-[26rem]" />
                <div className="space-y-6 text-[#2a807b]">
                  <div>
                    <p className="text-6xl tracking-[-0.08em]">40%</p>
                    <p className="mt-1 text-base text-[#4e5c59]">mais rápido no turnaround</p>
                  </div>
                  <div>
                    <p className="text-6xl tracking-[-0.08em]">30%</p>
                    <p className="mt-1 text-base text-[#4e5c59]">ganho de produtividade</p>
                  </div>
                  <div>
                    <p className="text-6xl tracking-[-0.08em]">90%+</p>
                    <p className="mt-1 text-base text-[#4e5c59]">satisfação dos radiologistas</p>
                  </div>
                </div>
              </div>
            </SliceSection>
            <section className="border-t border-[#e7dfd4] px-6 py-10 md:px-10 md:py-14">
              <Marker number="07" />
              <h2 className="max-w-sm text-[2.6rem] leading-[0.95] tracking-[-0.06em] text-[#141918] md:text-[3.2rem]">
                Confiado por times que puxam a saúde para frente.
              </h2>
              <div className="mt-10 grid gap-8 text-center text-[1.6rem] leading-none tracking-[-0.05em] text-[#232b2a] md:mt-14 md:text-[2.3rem] md:grid-cols-4">
                <span>Clínica Atlas</span>
                <span>Grupo Vitta</span>
                <span>Núcleo Prisma</span>
                <span>Instituto Vale</span>
              </div>
              <p className="mt-10 text-lg text-[#4e5c59]">e seguimos crescendo.</p>
            </section>
            <SliceSection
              number="08"
              title="Pronto para transformar sua operação de imagem?"
              description="Junte-se a equipes que estão redefinindo o possível na radiologia."
            >
              <div className="space-y-8">
                <CtaVisual className="mx-auto max-w-[26rem]" />
                <PrimaryButton href="/contact">Pedir acesso</PrimaryButton>
              </div>
            </SliceSection>
            <QuoteVisual />
            <footer className="px-6 py-10 md:px-10 md:py-12">
              <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
                <div>
                  <p className="text-[2rem] tracking-[-0.06em]">sagittal.health</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.22em] text-[#697572]">
                    by laudos.ai
                  </p>
                </div>
                <div className="space-y-3 text-sm text-[#4f5c5a]">
                  <Link href="/platform">Plataforma</Link>
                  <Link href="/integrations">Integrações</Link>
                  <Link href="/security">Segurança</Link>
                  <Link href="/about">Sobre</Link>
                  <Link href="/docs">Docs</Link>
                </div>
                <div className="space-y-3 text-sm text-[#4f5c5a]">
                  <Link href="/contact">Contato</Link>
                  <a href="mailto:enterprise@laudos.ai">enterprise@laudos.ai</a>
                  <a href="https://laudos.ai" target="_blank" rel="noreferrer">
                    laudos.ai
                  </a>
                </div>
              </div>
              <FooterSignals className="mt-12" />
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2dad0] pt-6 text-xs uppercase tracking-[0.2em] text-[#7d8a87]">
                <span>© 2026 sagittal.health. Todos os direitos reservados.</span>
                <div className="flex gap-6">
                  <Link href="/privacy">Privacidade</Link>
                  <Link href="/terms">Termos</Link>
                </div>
              </div>
            </footer>
          </Slice>
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import { ActivityLogIcon, CheckIcon, FileTextIcon, GlobeIcon, Link2Icon, LockClosedIcon } from "@radix-ui/react-icons";

import { cx } from "./site";

type VisualProps = { className?: string };

function FramedImage({
  src,
  alt,
  className,
  dark = false,
}: {
  src: string;
  alt: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cx(
        "overflow-hidden border border-[#cfc7bb] bg-white p-3",
        dark && "border-[#1d2424] bg-[#111516]",
        className,
      )}
    >
      <div className="relative w-full">
        <Image
          src={src}
          alt={alt}
          width={1024}
          height={1024}
          className="h-auto w-full object-cover"
          sizes="(max-width: 768px) 100vw, 28rem"
        />
      </div>
    </div>
  );
}

export function HeroVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/hero-scan.png"
      alt="Imagem sagital do encéfalo e coluna cervical em fundo escuro"
      className={className}
    />
  );
}

export function StudyVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/workflow-scan.png"
      alt="Imagem sagital cervical enquadrada com bloco teal"
      className={className}
    />
  );
}

export function WorklistVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/worklist-ui.png"
      alt="Interface escura de worklist radiológica"
      className={className}
      dark
    />
  );
}

export function IntegrationVisual({ className }: VisualProps) {
  const items = [
    ["PACS", "ORTHANC | DICOM"],
    ["EHR", "HL7 | FHIR"],
    ["Cloud", "AWS | AZURE"],
    ["Identity", "SSO | OAUTH 2.0"],
    ["Storage", "S3 | BLOB"],
    ["Analytics", "API | WEBHOOKS"],
  ];
  return (
    <div className={cx("grid grid-cols-2 overflow-hidden border border-[#d7d0c7] bg-[#fbf8f1]", className)}>
      {items.map(([title, subtitle]) => (
        <div key={title} className="border border-[#e7e0d4] p-5 md:p-6">
          <div className="mb-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#dbe4df] text-[#2a807b]">
            <Link2Icon className="h-4 w-4" />
          </div>
          <p className="text-xl leading-none tracking-[-0.04em] text-[#202726] md:text-2xl">{title}</p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#7f8f8c] md:text-[11px]">{subtitle}</p>
        </div>
      ))}
    </div>
  );
}

export function ArchitectureVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/architecture.png"
      alt="Corredor institucional em concreto com luz dura e cruz teal sutil"
      className={className}
    />
  );
}

export function CollaborationVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/collaboration.png"
      alt="Imagem de coluna lombar com cartões de comentário clínico sobrepostos"
      className={className}
    />
  );
}

export function EvidenceVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/evidence.png"
      alt="Arquitetura brutalista em preto e branco com figura humana pequena"
      className={className}
    />
  );
}

export function CtaVisual({ className }: VisualProps) {
  return (
    <FramedImage
      src="/images/cta-scan.png"
      alt="Imagem sagital final com marcadores teal"
      className={className}
    />
  );
}

export function QuoteVisual({ className }: VisualProps) {
  return (
    <div className={cx("relative overflow-hidden bg-[#145f5a] text-white", className)}>
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="p-8 md:p-10">
          <p className="max-w-xl text-3xl leading-[1.08] tracking-[-0.05em] md:text-4xl">
            “A sagittal.health é a base que faltava para nossa operação avançar com segurança.”
          </p>
          <p className="mt-8 text-sm uppercase tracking-[0.22em] text-white/72">
            Líder de radiologia • grupo parceiro
          </p>
        </div>
        <div className="relative min-h-[280px]">
          <Image
            src="/images/testimonial-doctor.png"
            alt="Retrato editorial de médico sênior"
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </div>
  );
}

export function FooterSignals({ className }: VisualProps) {
  const items = [
    { icon: LockClosedIcon, label: "Seguro por design" },
    { icon: ActivityLogIcon, label: "Pronto para enterprise" },
    { icon: GlobeIcon, label: "Baseado em padrões abertos" },
    { icon: FileTextIcon, label: "Privacidade em primeiro lugar" },
  ];
  return (
    <div className={cx("grid gap-6 border-t border-[#e2dad0] pt-10 text-[#7d8a87] md:grid-cols-4", className)}>
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-3">
          <Icon className="h-4 w-4 text-[#b1b9b7]" />
          <span className="text-sm">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-7 text-[#53625f]">
          <CheckIcon className="mt-2 h-3.5 w-3.5 text-[#2a807b]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

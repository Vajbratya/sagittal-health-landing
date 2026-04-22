import { ActivityLogIcon, CheckIcon, FileTextIcon, GlobeIcon, Link2Icon, LockClosedIcon } from "@radix-ui/react-icons";

import { cx } from "./site";

type VisualProps = { className?: string };

function ScanArt({
  className,
  accent = true,
  compact = false,
}: {
  className?: string;
  accent?: boolean;
  compact?: boolean;
}) {
  return (
    <svg viewBox="0 0 620 760" className={cx("h-full w-full", className)}>
      <rect width="620" height="760" fill="#0b0f10" />
      <rect x="34" y="34" width="552" height="692" rx="28" fill="#101617" stroke="#293232" />
      <path d="M224 148c48-8 102 6 145 40 46 36 74 81 84 136 10 53-3 102-36 146-29 39-74 71-127 82-58 12-126-6-174-48-44-38-70-87-76-142-8-73 19-138 76-187 31-27 68-44 108-53Z" fill="#171f20" />
      <path d="M286 120c56 26 103 72 128 133 21 52 19 106-3 157-20 46-57 86-110 110-40 19-83 25-124 19 43-14 77-38 102-72 27-36 41-79 44-128 2-42-4-81-21-116-17-36-44-70-82-103 24-4 43-4 66 0Z" fill="#f1efe8" fillOpacity="0.18" />
      <path d="M266 162c56 31 98 78 117 140 16 51 10 101-16 148-26 46-69 81-128 100-22 8-44 12-68 14 44-17 78-45 102-84 24-39 34-83 31-134-4-71-41-134-109-191 26-1 46 1 71 7Z" fill="#f6f4ee" fillOpacity="0.62" />
      <path d="M257 162c-16 33-27 69-32 109-9 75 8 147 54 214-51-31-90-82-103-140-16-70 5-136 60-189 6-5 11-10 21-15Z" fill="#0d1213" />
      {accent ? (
        <>
          <path d="M302 78v34" stroke="#2f918b" strokeWidth="3" strokeLinecap="round" />
          <path d="M302 648v34" stroke="#2f918b" strokeWidth="3" strokeLinecap="round" />
          <path d="M108 362h34" stroke="#2f918b" strokeWidth="3" strokeLinecap="round" />
          <path d="M478 362h34" stroke="#2f918b" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
      {compact ? null : <rect x="470" y="526" width="70" height="70" fill="#137a74" fillOpacity="0.75" />}
    </svg>
  );
}

function ArchitectureArt() {
  return (
    <svg viewBox="0 0 620 760" className="h-full w-full">
      <rect width="620" height="760" fill="#121515" />
      <path d="M0 0h620v760H0z" fill="url(#g0)" />
      <path d="M366 92h166v576H214V250z" fill="#1c2021" />
      <path d="M214 250h152v418H92V346z" fill="#101415" />
      <path d="M266 250h86v418h-86z" fill="#24292a" />
      <path d="M92 346h174L92 506z" fill="#171b1c" />
      <path d="M352 250h180L352 432z" fill="#2a3031" />
      <path d="M262 216h24v24h-24zM274 204h2v48h-2zM250 226h48v2h-48z" fill="#2c8d88" />
      <defs>
        <linearGradient id="g0" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#0d1010" />
          <stop offset="1" stopColor="#232728" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CurvedHallArt() {
  return (
    <svg viewBox="0 0 620 760" className="h-full w-full">
      <rect width="620" height="760" fill="#ece7df" />
      <path d="M345 0c167 0 275 139 275 300v460H319c92-83 163-196 199-332 23-84 30-169 19-258-8-63-30-119-65-170-32 0-76 0-127 0Z" fill="#3a3c3d" />
      <path d="M228 86c173 0 294 148 294 300S401 680 228 680c51-50 90-103 117-162 34-73 51-150 51-232 0-70-12-137-36-200-30 0-74 0-132 0Z" fill="#5b5d5e" />
      <path d="M112 174c155 0 262 128 262 266S267 706 112 706c39-40 68-84 90-135 29-66 43-136 43-210 0-63-10-124-31-187-23 0-57 0-102 0Z" fill="#1b1d1e" />
      <circle cx="398" cy="582" r="8" fill="#171717" />
      <rect x="394" y="590" width="10" height="44" rx="5" fill="#171717" />
    </svg>
  );
}

export function HeroVisual({ className }: VisualProps) {
  return <div className={cx("overflow-hidden border border-[#cfc7bb] bg-white p-3", className)}><ScanArt /></div>;
}

export function StudyVisual({ className }: VisualProps) {
  return (
    <div className={cx("relative overflow-hidden border border-[#cfc7bb] bg-white p-3", className)}>
      <ScanArt accent={false} />
      <div className="absolute bottom-0 right-0 h-24 w-24 bg-[#157b75]" />
    </div>
  );
}

export function WorklistVisual({ className }: VisualProps) {
  return (
    <div className={cx("overflow-hidden rounded-[1.4rem] border border-[#121616]/10 bg-[#111516] p-4 text-white shadow-[0_30px_90px_rgba(8,12,13,0.18)]", className)}>
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <p className="text-sm font-medium text-white">Worklist</p>
        <span className="text-xs text-white/40">x</span>
      </div>
      <div className="mb-4 mt-3 flex gap-2 text-[10px] uppercase tracking-[0.22em] text-white/42">
        {["All", "Today", "STAT", "Follow-ups"].map((item) => (
          <span key={item} className="rounded-full border border-white/10 px-2 py-1">{item}</span>
        ))}
      </div>
      <div className="space-y-3">
        {[
          ["Jane Cooper", "MR • Spine", "02:42", "Em revisão"],
          ["Floyd Miles", "CT • Chest", "06:10", "Em andamento"],
          ["Cody Fisher", "MR • Knee", "09:51", "Pendente"],
          ["Esther Howard", "CT • Abdomen", "02:31", "Concluído"],
        ].map(([name, exam, time, status]) => (
          <div key={name} className="flex items-center gap-3 rounded-[1rem] border border-white/8 bg-black/15 p-3">
            <div className="h-11 w-11 overflow-hidden rounded-full border border-white/10">
              <ScanArt className="scale-[1.8]" compact />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-white">{name}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/38">{exam} • Hoje, {time}</p>
            </div>
            <span className="rounded-full border border-[#2b8b86]/30 bg-[#2b8b86]/12 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[#8fd3cf]">{status}</span>
          </div>
        ))}
      </div>
    </div>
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
        <div key={title} className="border border-[#e7e0d4] p-6">
          <div className="mb-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#dbe4df] text-[#2a807b]">
            <Link2Icon className="h-4 w-4" />
          </div>
          <p className="text-2xl leading-none tracking-[-0.04em] text-[#202726]">{title}</p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#7f8f8c]">{subtitle}</p>
        </div>
      ))}
    </div>
  );
}

export function ArchitectureVisual({ className }: VisualProps) {
  return <div className={cx("overflow-hidden border border-[#cfc7bb] bg-white p-3", className)}><ArchitectureArt /></div>;
}

export function CollaborationVisual({ className }: VisualProps) {
  return (
    <div className={cx("relative overflow-hidden border border-[#cfc7bb] bg-white p-3", className)}>
      <ScanArt className="scale-[1.02]" />
      <div className="absolute right-12 top-28 w-52 rounded-[1.2rem] border border-white/8 bg-[#1b2222]/94 p-4 text-white shadow-[0_20px_50px_rgba(5,8,9,0.35)]">
        {[
          ["Dr. Lin", "L4-L5 disc protrusion noted."],
          ["Dr. Patel", "Agree. Recommend clinical correlation."],
        ].map(([name, msg]) => (
          <div key={name} className="mb-3 rounded-[1rem] border border-white/8 bg-white/[0.03] p-3 last:mb-0">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-white/10" />
              <div>
                <p className="text-sm text-white">{name}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/38">Hoje, 10:15</p>
              </div>
            </div>
            <p className="text-sm leading-6 text-white/76">{msg}</p>
          </div>
        ))}
        <div className="mt-3 rounded-[0.9rem] border border-white/8 px-3 py-2 text-xs text-white/35">Adicionar comentário...</div>
      </div>
    </div>
  );
}

export function EvidenceVisual({ className }: VisualProps) {
  return <div className={cx("overflow-hidden border border-[#cfc7bb] bg-white p-3", className)}><CurvedHallArt /></div>;
}

export function CtaVisual({ className }: VisualProps) {
  return <div className={cx("overflow-hidden border border-[#cfc7bb] bg-white p-3", className)}><ScanArt compact /></div>;
}

export function QuoteVisual({ className }: VisualProps) {
  return (
    <div className={cx("relative overflow-hidden bg-[#145f5a] text-white", className)}>
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="p-10">
          <p className="max-w-xl text-4xl leading-[1.08] tracking-[-0.05em]">“A sagittal.health é a base que faltava para nossa operação avançar com segurança.”</p>
          <p className="mt-8 text-sm uppercase tracking-[0.22em] text-white/72">Líder de radiologia • grupo parceiro</p>
        </div>
        <div className="relative min-h-[280px]">
          <svg viewBox="0 0 420 320" className="absolute inset-0 h-full w-full">
            <rect width="420" height="320" fill="#145f5a" />
            <path d="M280 64c40 0 70 18 92 47 20 28 29 64 27 105-2 39-14 69-36 91-20 20-45 31-76 31-31 0-57-11-78-32-22-23-33-51-33-86 0-31 9-57 27-79 19-22 44-35 77-41Z" fill="#d7d4ce" fillOpacity="0.95" />
            <path d="M267 122c18-28 44-45 79-52-18-11-40-17-66-17-27 0-50 8-69 25-18 16-31 37-38 63 28-6 53-10 76-19 7 0 12 0 18 0Z" fill="#f1eee7" fillOpacity="0.88" />
            <path d="M183 297c18-44 50-71 98-82 56-13 104-4 139 26v79H183v-23Z" fill="#104d49" />
          </svg>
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

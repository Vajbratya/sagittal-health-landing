import { StandardPage } from "@/components/site";

export default function AboutPage() {
  return (
    <StandardPage
      eyebrow="Sobre"
      title="Feita para tudo o que acontece depois da imagem."
      lede="A sagittal.health é uma iniciativa by laudos.ai para dar forma operacional ao que normalmente se perde entre leitura, laudo, comunicação e governança."
      sections={[
        {
          title: "Por que a sagittal.health existe",
          body: "A maior parte da fricção da radiologia não nasce da imagem em si, mas do que acontece depois: coordenação, urgência, responsabilidade e prova.",
        },
        {
          title: "By laudos.ai",
          body: "A profundidade clínica e operacional já existe na base da laudos.ai. A sagittal.health organiza essa capacidade em uma frente mais clara para grupos, clínicas e hospitais.",
        },
        {
          title: "O que estamos construindo",
          body: "Uma plataforma que respeita o ambiente real da radiologia e melhora o fluxo sem vender ficção de rip and replace.",
        },
      ]}
    />
  );
}

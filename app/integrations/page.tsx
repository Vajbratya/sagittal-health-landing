import { StandardPage } from "@/components/site";

export default function IntegrationsPage() {
  return (
    <StandardPage
      eyebrow="Integrações"
      title="Conecta o que a operação já usa."
      lede="A sagittal.health foi desenhada para entrar em ambientes reais de radiologia, com integração a padrões e sistemas existentes."
      sections={[
        {
          title: "PACS e RIS",
          body: "A plataforma conversa com ecossistemas já implantados, preservando workstation, origem dos estudos e fluxo da operação.",
          bullets: ["PACS", "RIS", "DICOMweb", "HL7 / FHIR"],
        },
        {
          title: "Identidade e compliance",
          body: "SSO, controle de acesso, segmentação por organização e rastreabilidade operam na mesma base da aplicação.",
          bullets: ["SSO / OAuth", "Controle por papel", "Auditoria"],
        },
        {
          title: "Dados e analytics",
          body: "Logs, storage, APIs e webhooks permitem ligar a camada operacional a métricas, observabilidade e rotinas internas.",
          bullets: ["S3 / Blob", "APIs", "Webhooks"],
        },
      ]}
    />
  );
}
